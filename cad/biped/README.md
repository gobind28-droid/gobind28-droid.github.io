# Bipedal robot — final assembly

A scaled-up (1.3×) version of the open-source [Open Duck Mini](https://github.com/apirrone/Open_Duck_Mini), redesigned in SolidWorks around Feetech STS3215 servos. 525 mm tall.

**[View the labelled 3D assembly on the portfolio →](https://gobind28-droid.github.io/#cad/biped)**

## Bill of materials

21 different parts, 44 parts in total. Item numbers match the numbered labels on the 3D model.

| Item | Part | Qty | SolidWorks / STEP name | Notes |
|---:|---|---:|---|---|
| 1 | Head shell | **1** | `Head model Self` | Outer head shell, 197 × 198 mm |
| 2 | Head roll mount | **1** | `Mechanical_Parts_2 - head_roll_mount` | Carries the head roll servo |
| 3 | Head yaw-to-roll bracket | **1** | `Mechanical_Parts_2 - head_yaw_to_roll` | Joins the head yaw and roll axes |
| 4 | Head pitch-to-yaw bracket | **1** | `Mechanical_Parts_2 - head_pitch_to_yaw` | Joins the neck pitch and head yaw axes |
| 5 | Neck link | **1** | `Neck_part` | Neck pitch link |
| 6 | Torso top cover | **1** | `Torso_TOP_Cover1.25x2025` | Top of the torso shell |
| 7 | Torso front cover | **1** | `Torso_Front_Cover1.25x2025` | Front of the torso shell, with vents |
| 8 | Back cover | **1** | `Back` | Back of the torso shell |
| 9 | Torso bottom cover | **1** | `Torso_Bottom_Cover1.25x2025` | Underside of the torso shell |
| 10 | Trunk frame, top | **1** | `Mechanical_Parts_2 - trunk_top` | Internal trunk frame, upper |
| 11 | Trunk frame, bottom | **1** | `Mechanical_Parts_2 - trunk_bottom` | Internal trunk frame, lower |
| 12 | Hip roll mount, top | **3** | `roll motor top` | Holds a hip roll servo (top half) |
| 13 | Hip roll mount, bottom | **2** | `Mechanical_Parts_2 - roll_motor_bottom` | Holds a hip roll servo (bottom half) |
| 14 | Hip roll-to-pitch bracket, left | **1** | `left_roll_to_pitch` | Hip bracket from roll to pitch axis, left leg |
| 15 | Hip roll-to-pitch bracket, right | **1** | `left_roll_to_right` | Hip bracket from roll to pitch axis, right leg |
| 16 | Leg link (thigh and shin) | **4** | `Leg_part` | Same part used for both thighs and both shins |
| 17 | Foot | **2** | `foot_new` | Main foot |
| 18 | Foot side plate, 4 mm | **2** | `foot_side_2(24)` | 4 mm side plate on each foot |
| 19 | Foot side plate, 16 mm | **2** | `foot_side_3(24)` | 16 mm side plate on each foot |
| 20 | Foot pad, TPU | **2** | `foot_tpu` | Printed in TPU for grip, one per foot |
| 21 | Servo, Feetech STS3215 | **14** | `STS3215_c` | Feetech STS3215 serial bus servo, the model includes its case, horns, screws and connectors |

Each servo (item 21) is one Feetech STS3215; its CAD model includes the case, horns, screws and connectors. The same table is in [`bom.csv`](bom.csv).

## Files

| File / folder | What's in it |
|---|---|
| `Biped - Final Assembly.STEP` | The full assembly, every part in position |
| [`components/`](components) | One STEP file per part, matching the parts used in the final assembly. The file name gives the item number and quantity, e.g. `21 Servo, Feetech STS3215 (x14).STEP` |
| [`other-versions/`](other-versions) | An earlier version of the hip roll mount top (item 12) that is not used in the final assembly |
| [`solidworks/`](solidworks) | The native SolidWorks assembly (`Biped_assem.SLDASM`) |

Units: millimetres. STEP files open in any CAD package (SolidWorks, Fusion, FreeCAD, Onshape).
