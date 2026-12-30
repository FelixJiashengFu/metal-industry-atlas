# H14 | 制造技术 | 锻造、轧制与挤压中的金属流动 | Metal flow in forging, rolling and extrusion

从一段棒料到一只锻环、一卷薄板或一根空心型材，材料往哪里流、哪里变形不足，往往决定成品最先从哪里失效。

## 先按形状分配材料

阶梯轴和曲轴在不同截面上需要的金属量差别很大，适合先制坯再局部聚料和分料。长直板带和型钢可让材料连续通过辊缝，以多个道次逐步改变截面。复杂但沿长度基本恒定的铝合金截面则适合挤压。若只为加工少量样件，需把制模、调机、头尾切损与切削去除量一并计入成本。[[BULK]] [[R006]] [[R018]] [[R082]]

分析塑性流动可先用体积近似不变做核算。实际下料还要加上飞边、冲孔芯料、烧损、料头、试样和切边，并统一尺寸对应的温度。含孔隙铸锭发生压实或材料存在显著温差时，优先以质量核算收得率。

## 锻件的危险位置在流线转折处

自由锻适合单件大型轴和锭坯开坯，砧宽、送进量、翻转与压下的组合会影响变形能否传入中心。闭式模锻更适合稳定批量的连杆等复杂件。预锻要让金属先进入大头、小头和杆部所需的位置，终锻再填充圆角和薄肋。若两股已氧化的表面被卷入内部，外轮廓即使饱满也可能留下折叠。[[P076]] [[P077]] [[R007]]

锻造流线常由变形后的偏析带和夹杂排列显现，不能把它直接等同于单个晶粒的长轴。轴肩、曲柄圆角和连杆过渡区要比较低倍流线图与成品加工轮廓。若后续车削切断了沿圆角连续分布的流线，应重新检查制坯形状、分模位置和加工余量，并通过代表性疲劳试验确认影响。[[R174]] [[Q12]] [[Q25]]

## 算例：环轧扩径会使壁厚减到多少

对矩形截面的环坯，设平均直径 Dₘ = (外径 + 内径) / 2，径向壁厚 s = (外径 − 内径) / 2，轴向高度为 h，则体积 V = πDₘsh。假设平均直径从 400 mm 增到 640 mm，原壁厚 80 mm、高 100 mm，忽略烧损和温差。若高度不变，终壁厚为 400 × 80 / 640 = 50 mm，对应外径 690 mm、内径 590 mm。

若轴向辊同时把高度压至 95 mm，终壁厚变为 400 × 80 × 100 / (640 × 95) ≈ 52.63 mm。这里保持的是平均直径，因此内外径都要重算。现场还应在多个角度测壁厚、椭圆度和端面翘曲。平均量守恒无法发现偏心或局部薄壁。[[P080]] [[R058]] [[Q04]]

## 轧制时同时跟踪减薄、板形与组织

热轧阶段利用再结晶和相变控制组织。热机械轧制可在奥氏体再结晶受抑的阶段积累变形，再通过控制冷却细化转变组织。应记录各道次入口厚度、终轧温度、冷却历程和头中尾位置。后续高温成形或热处理可能改变原交货状态，需在最终热历程后复核性能。[[P067]] [[P068]] [[R014]] [[FM]]

假设带材经过两个冷轧道次，从 4.0 mm 减到 3.0 mm，再减到 2.4 mm。两次压下率为 25% 和 20%，总压下率为 1 − 0.75 × 0.80 = 40%。取厚向真应变的绝对值，ln(4.0/2.4) ≈ 0.511，恰等于两道次相应数值之和。只有在忽略宽展时，才能据此估算长度变为原来的 1.67 倍。[[P069]]

边浪提示边部相对中部伸长更多，中浪则相反。将横向厚度曲线、轧辊热凸度、弯辊记录和张力释放后的板形配对。若带张力在线测量平直而剪开后翘曲，还要检查残余应力和矫直状态。单点厚度合格无法证明整幅可冲压。[[P075]] [[R015]]

## 挤压空心型材为什么要找焊合线

分流组合模让金属绕过支撑模芯的桥位，在焊合室重新汇合。纵向焊合线的位置由分流和模具布局决定，前后两根铸棒交替时还可能出现横向过渡区。订货要求无缝管时，要核实芯棒、空心坯及成品标准对制造方法的规定。[[P089]] [[P090]] [[EXT]]

| 异常 | 优先对照 | 验证方式 |
|---|---|---|
| 薄筋短缺或截面扭转 | 各出口流速、模具工作带与牵引约束 | 比较模孔、头中尾截面以及矫直前后形状 |
| 扩口沿固定方向开裂 | 焊合线位置、出口温度和换棒过渡区 | 在截面标出裂纹方位，再做跨焊合线取样 |
| 同批型材强度离散 | 合金批次、出口温度、在线冷却与时效装载 | 厚薄壁分别测硬度，并按产品要求做拉伸 |

以车用吸能型材为例，除尺寸和静态强度外，实际压溃中出现的纵裂、折叠顺序和载荷曲线都应纳入试制评审。一般工业型材标准可帮助确定交付条件，具体吸能要求需要由产品设计和验证计划另行给出。[[P091]] [[R089]] [[G6892]] [[CRASH]]

<!-- ATLAS-AUTO-LINKS -->

## 关联条目与出处

- [BULK · ASM Handbook 14A · Metalworking: Bulk Forming](https://dl.asminternational.org/handbooks/edited-volume/31/Metalworking-Bulk-Forming)
- [R006 · 曲轴与偏心轴](https://felixjiashengfu.github.io/metal-industry-atlas/#R006)
- [R018 · 热轧 H 型钢与槽角钢](https://felixjiashengfu.github.io/metal-industry-atlas/#R018)
- [R082 · 铝挤压散热器](https://felixjiashengfu.github.io/metal-industry-atlas/#R082)
- [P076 · 自由锻](https://felixjiashengfu.github.io/metal-industry-atlas/#P076)
- [P077 · 闭式及飞边模锻](https://felixjiashengfu.github.io/metal-industry-atlas/#P077)
- [R007 · 连杆与小头衬套](https://felixjiashengfu.github.io/metal-industry-atlas/#R007)
- [R174 · 阶梯花键轴与半轴](https://felixjiashengfu.github.io/metal-industry-atlas/#R174)
- [Q12 · 金相与晶粒度](https://felixjiashengfu.github.io/metal-industry-atlas/#Q12)
- [Q25 · 疲劳与裂纹扩展](https://felixjiashengfu.github.io/metal-industry-atlas/#Q25)
- [P080 · 环形轧制](https://felixjiashengfu.github.io/metal-industry-atlas/#P080)
- [R058 · 重型开式锻造法兰与环件](https://felixjiashengfu.github.io/metal-industry-atlas/#R058)
- [Q04 · 圆度、圆柱度与跳动](https://felixjiashengfu.github.io/metal-industry-atlas/#Q04)
- [P067 · 板带热轧](https://felixjiashengfu.github.io/metal-industry-atlas/#P067)
- [P068 · 热机械控制轧制与冷却](https://felixjiashengfu.github.io/metal-industry-atlas/#P068)
- [R014 · 热机械轧制中厚板](https://felixjiashengfu.github.io/metal-industry-atlas/#R014)
- [FM · Ferrous Metals Processing · JRC131649](https://doi.org/10.2760/196475)
- [P069 · 冷轧减薄](https://felixjiashengfu.github.io/metal-industry-atlas/#P069)
- [P075 · 辊式与拉伸矫直](https://felixjiashengfu.github.io/metal-industry-atlas/#P075)
- [R015 · 冷轧深冲板卷](https://felixjiashengfu.github.io/metal-industry-atlas/#R015)
- [P089 · 分流组合模空心挤压](https://felixjiashengfu.github.io/metal-industry-atlas/#P089)
- [P090 · 芯棒挤压无缝管](https://felixjiashengfu.github.io/metal-industry-atlas/#P090)
- [EXT · Aluminum Extrusion Process Basics](https://aec.org/aluminum-extrusion-process)
- [P091 · 在线淬冷与拉伸校直](https://felixjiashengfu.github.io/metal-industry-atlas/#P091)
- [R089 · 铝合金保险杠梁与吸能盒](https://felixjiashengfu.github.io/metal-industry-atlas/#R089)
- [G6892 · 一般工业用铝及铝合金挤压型材](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=58108BA2613BD94536712DC11197ECD8)
- [CRASH · Automotive manual · Crash management systems](https://european-aluminium.eu/wp-content/uploads/2022/11/4_aam_crash-management-systems1.pdf)
