# Orient — Rev B CAD

The second iteration of Orient, a 3-DOF Stewart-style ball-balancing platform, designed in SolidWorks.

**[View the labelled 3D assembly on the portfolio →](https://gobind28-droid.github.io/#project/orient)**

## Bill of materials

11 different parts, 24 parts in total. Item numbers match the numbered labels on the 3D model.

| Item | Part | Qty | SolidWorks file | Notes |
|---:|---|---:|---|---|
| 1 | Base plate | **1** | `Base Plate` | 271 × 317 mm base; raised centre mount carries the three motor brackets |
| 2 | Motor bracket | **3** | `Motor Bracket` | Holds one servo to the base |
| 3 | Servo motor | **3** | `Motor Mock` | RDS3235 digital servo (simplified model in CAD) |
| 4 | Servo arm v2.1 | **6** | `ArmVers2_1` | Two per servo, one each side of the servo horn |
| 5 | Connecting link | **3** | `Arm2` | 63 mm link from the servo arms up to the plate |
| 6 | Plate joint | **3** | `plate joint` | Clevis that joins each link to the balancing plate |
| 7 | Balancing plate | **1** | `Balancing plate` | 200 mm disc with three M3 mounting tabs; 3 mm sheet, cut from DXF |
| 8 | Camera stand | **1** | `cam stand` | 350 mm tapered stand for the overhead camera |
| 9 | Camera mount, head | **1** | `cam mount` | Outer end of the camera arm; the camera sits underneath it |
| 10 | Camera mount, arm | **1** | `cam_mount_2` | Joins the camera head to the top of the stand |
| 11 | Camera module v2.1 | **1** | `Cam V2.1 v1` | 25 × 24 mm camera board |

The same table is in [`bom.csv`](bom.csv) for spreadsheets.

## Folders

| Folder | What's in it |
|---|---|
| `Orient Rev B - Final Assembly.STEP` | The full assembly, every part in position |
| [`components/`](components) | One STEP file per part, taken from the final assembly. The file name gives the item number and quantity, e.g. `04 Servo arm v2.1 (x6).STEP` |
| [`solidworks/`](solidworks) | Native SolidWorks parts and assemblies (`Final Assem 2.SLDASM` is the top level), plus the balancing-plate DXF/DWG |
| [`misc/`](misc) | Parts that are used but not modelled in the final assembly (see below) |
| [`other-versions/`](other-versions) | Alternate versions of parts in the assembly: earlier camera mounts and camera stand, the loose base plate, arms and bracket files, and another version of the plate joint (`ggg`) |

## Misc parts

Used on the build but not modelled in the final assembly.

| Part | Qty | File | Notes |
|---|---:|---|---|
| Spacer | 1 | `misc/Spacer - camera stand to joint (spacer_2) (x1).STEP` | Goes between the camera stand and its joint |

`other-versions/Plate joint - alternate version (ggg).STEP` is another version of the plate joint (item 6).

Units: millimetres. STEP files open in any CAD package (SolidWorks, Fusion, FreeCAD, Onshape).
