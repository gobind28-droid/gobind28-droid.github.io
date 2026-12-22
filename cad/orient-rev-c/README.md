# Orient — Rev C CAD

The third and final iteration of Orient, a 3-DOF Stewart-style ball-balancing platform, designed in SolidWorks.

**[View the labelled 3D assembly on the portfolio →](https://gobind28-droid.github.io/#cad/orient-rev-c)**

## What changed from Rev B

- **New base.** A single round pedestal with the three servo mounts built in. It replaces the Rev B base plate and its three separate motor brackets.
- **Revised plate joint.** Rev C uses the `ggg` version of the plate joint.
- Everything else (servos, servo arms, links, balancing plate) is the same as [Rev B](../orient-rev-b).
- The camera stand, camera mount and camera are not part of this assembly file.

## Bill of materials

6 different parts, 17 parts in total, down from 24 in Rev B. Item numbers match the numbered labels on the 3D model.

| Item | Part | Qty | vs Rev B | SolidWorks file | Notes |
|---:|---|---:|---|---|---|
| 1 | Base with integrated servo mounts | **1** | New | `Orient_Stewart Platform` | 155 × 156 × 73 mm round pedestal with the three servo mounts built in; replaces the Rev B base plate and motor brackets |
| 2 | Servo motor (RDS3235) | **3** | Same | `Motor Mock` | Simplified model in CAD; same as Rev B |
| 3 | Servo arm v2.1 | **6** | Same | `ArmVers2_1` | Two per servo, one on each side; same as Rev B |
| 4 | Connecting link | **3** | Same | `Arm2` | 63 mm link from the servo arms up to the plate; same as Rev B |
| 5 | Plate joint | **3** | Changed | `ggg` | Revised clevis joining each link to the plate (the ggg version) |
| 6 | Balancing plate | **1** | Same | `Balancing plate` | 200 mm disc, three M3 tabs, 3 mm sheet; same as Rev B |

The same table is in [`bom.csv`](bom.csv) for spreadsheets.

## Files

| File / folder | What's in it |
|---|---|
| `Orient Rev C - Final Assembly.STEP` | The full assembly, every part in position |
| [`components/`](components) | One STEP file per part, taken from the final assembly. The file name gives the item number and quantity, e.g. `03 Servo arm v2.1 (x6).STEP` |

Units: millimetres. STEP files open in any CAD package (SolidWorks, Fusion, FreeCAD, Onshape).
