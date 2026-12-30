"""Domain, link and packaging tests without third-party packages."""
import contextlib
import csv
import io
import pathlib
import re
import sys
import unittest
import urllib.parse
import zipfile

ROOT=pathlib.Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/'scripts'))
import build

class AtlasTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.t=build.load()
        cls.by=build.validate(cls.t)

    def test_unique_names_and_urls(self):
        for k in ('r','m','p','q','d','g','b'):
            self.assertEqual(len({r['name'] for r in self.t[k]}),len(self.t[k]),k)
        ext=self.t['s']+self.t['b']
        self.assertEqual(len({r['url'] for r in ext}),len(ext))
        for row in ext:
            u=urllib.parse.urlparse(row['url'])
            self.assertEqual(u.scheme,'https',row['id'])
            if u.hostname=='openstd.samr.gov.cn':
                self.assertRegex(row['url'],r'hcno=[0-9A-F]{32}$')

    def test_reference_degree(self):
        linked=set()
        for r in self.by.values():
            for field in ('path','materials','tests','refs','applies','material'):
                linked.update(r.get(field,'').split())
        for k in 'bsmpq':
            self.assertFalse({r['id']for r in self.t[k]}-linked,k)
        for r in self.t['g']:
            cites={self.by[x]['type'] for x in r['refs'].split()}
            self.assertTrue(cites.intersection(('b','s')),r['id'])

    def test_representative_route_checks(self):
        for r in self.t['r']:
            vs=r['path'].split()
            self.assertGreaterEqual(len(vs),2,r['id'])
            if 'P050' in vs and 'P052' in vs:
                self.assertLess(vs.index('P052'),vs.index('P050'),r['id'])
        self.assertIn('P341',self.by['R022']['path'].split())
        self.assertIn('A351',self.by['R060']['refs'].split())
        self.assertIn('A403',self.by['R059']['refs'].split())
        self.assertIn('P197',self.by['R089']['path'].split())
        self.assertIn('M109',self.by['R210']['materials'].split())
        self.assertEqual(self.by['D11']['type'],'d')
        self.assertEqual(self.by['AWS11']['type'],'s')

    def test_grades_and_numerical_conditions(self):
        nums=self.t['n']
        self.assertTrue(all(r['condition'] and r['note'] for r in nums))
        y={r['value'] for r in nums if r['material']=='M53' and 'T6 · Rp0.2' in r['name']}
        self.assertEqual(y,{'160','170'})
        for n in nums:
            if n['unit']=='g/cm³':self.assertGreater(float(n['value']),0)
        self.assertAlmostEqual(7.85*864*6000/1e6,40.6944)
        self.assertAlmostEqual(275/2/7.133,19.2766,places=4)

    def test_all_local_markdown_links(self):
        for p in ROOT.rglob('*.md'):
            for dest in re.findall(r'\]\(([^)]+)\)',p.read_text(encoding='utf8')):
                if dest.startswith(build.SITE+'#'):
                    x=dest.split('#',1)[1].split('?')[0]
                    self.assertTrue(x in self.by or x in self.t or x in ('tools','compare','all','about','saved','atlas','forms'),(p,x))
                if dest.startswith(('https://','#')): continue
                self.assertTrue((p.parent/dest).is_file(),(p,dest))

    def test_offline_copy(self):
        templates=build.load_templates()
        self.assertEqual(set(templates.keys()),{'ITP.tsv','NCR.md','RFQ.md','cost.tsv','handover.md','routing.tsv','substitution.tsv','traceability.tsv'})
        with zipfile.ZipFile(ROOT/'docs'/'Metal-Atlas-offline.zip') as z:
            self.assertIsNone(z.testzip())
            doc=z.read('Metal-Atlas.html')
            self.assertEqual(doc,build.standalone())
            self.assertNotIn(b'<script defer src=',doc)
            self.assertNotIn(b'href="site.css"',doc)
            self.assertIn(b'window.MODELS=',doc)
            self.assertIn(b'window.ATLAS=',doc)
            self.assertIn(b'window.atlasPage=',doc)
            self.assertIn(b'window.formsPage=',doc)
            self.assertIn(b'"templates":{',doc)
            self.assertEqual(len(z.namelist()),10)

if __name__=='__main__':
    unittest.main()
