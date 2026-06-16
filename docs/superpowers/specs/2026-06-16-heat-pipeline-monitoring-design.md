# Heat Pipeline Monitoring System Design

## Purpose

Build a map-based heat pipeline monitoring and inspection system. The first prototype focuses on the control-room map dashboard, while keeping space for excavation integration, field inspection, drawing editing, and login/role management.

## Primary Users

- Control-room operator: monitors pipeline status, alarms, and unresolved actions on a PC dashboard.
- Field inspector: records inspection results, photos, and notes from mobile or tablet workflows in a later phase.
- Reporting user: reviews inspection rate, alarm history, unresolved issues, and risk summaries.

## Top Navigation

The first screen uses a fixed top navigation with these buttons:

- Heat Pipeline Monitoring System
- Excavation System Integration
- Field Inspection
- Drawing Editing
- Login

For the first prototype, only Heat Pipeline Monitoring System is fully implemented. The other menu items can open placeholder screens or simple "in preparation" pages until their workflows are designed.

## Heat Pipeline Monitoring Dashboard

The dashboard is organized into three vertical zones below the top navigation.

### Status Summary

The top status row shows four operational indicators:

- Overall status
- Unresolved alarms
- Today's inspection rate
- Risk section count

Each indicator should be visually scannable and use state colors consistently:

- Normal: green
- Caution: yellow or amber
- Risk: red
- Not inspected or unknown: gray

### Main Layout

The main content area has three columns:

- Left panel: section and facility list
- Center panel: map with pipeline, sensors, and alarm locations
- Right panel: selected facility detail

The center map is the primary workspace. The left and right panels support searching, filtering, and responding to what is selected on the map.

### Left Panel: Section And Facility List

The left panel includes:

- Search input
- Filter by section
- Filter by facility type
- Filter by status
- List of pipeline sections, valves, manholes, sensors, and major points

Selecting an item should focus the map and update the right detail panel.

### Center Panel: Map

The map includes:

- Pipeline route lines
- Facility markers
- Sensor markers
- Alarm markers
- Status color display by section or marker

The first prototype can use sample coordinates and sample pipeline geometry. Real GIS, CAD, Excel, or drawing data will be imported after the source data is confirmed.

### Right Panel: Selected Facility Detail

The right panel shows details for the selected section, facility, or alarm:

- Basic information
- Current status
- Recent inspections
- Recent alarms
- Maintenance or action status
- Last updated time

For the first prototype, these values can come from sample data.

## Initial Data Model

Use these entities as the first standard data structure:

- `pipeline_section`: pipeline segment, route geometry, status, risk level
- `facility`: valve, manhole, sensor, key point, or other managed asset
- `inspection`: inspection date, inspector, result, photos, notes, abnormal findings
- `alert`: sensor or manual alarm, severity, location, status, occurrence time
- `maintenance_action`: response action, owner, due date, completion status

This structure allows the system to connect map display, field inspection, sensor alarm, and reporting features around the same asset data.

## First Prototype Scope

The first prototype should include:

- Fixed top navigation
- Heat Pipeline Monitoring System dashboard
- Four status summary cards
- Three-column control-room layout
- Sample pipeline route on a map
- Sample facility and sensor markers
- Status colors for normal, caution, risk, and unknown
- Click or selection behavior that updates the right detail panel
- Placeholder screens for Excavation System Integration, Field Inspection, Drawing Editing, and Login

The first prototype should not require:

- Real sensor integration
- Real GIS/CAD import
- Full login and permission logic
- Mobile field inspection implementation
- Drawing editing tools
- Automated report generation

## Later Expansion

After the first dashboard prototype is working, add features in this order:

1. Source data inventory and conversion from available GIS, CAD, Excel, PDF, or drawing files.
2. Field inspection workflow with mobile-friendly inspection entry, photo upload, and abnormality reporting.
3. Excavation system integration with construction locations, permit status, and risk-radius overlap with pipelines.
4. Sensor ingestion and alarm rules for temperature, pressure, flow, leak detection, or ground movement.
5. Drawing editing for pipeline route, facility, and sensor location updates.
6. Reporting dashboard for inspection rate, unresolved alarms, risk sections, and action history.
7. Login and role-based permissions for operator, inspector, manager, and administrator.

## Success Criteria

The first prototype is successful when:

- A user can immediately recognize it as a heat pipeline monitoring dashboard.
- The top navigation matches the requested menu structure.
- The dashboard shows overall status, unresolved alarms, today's inspection rate, and risk section count.
- The map visually displays pipeline routes, sensors, and alarm locations.
- Selecting a section, facility, or marker updates the detail panel.
- The prototype can run with sample data before real operational data is prepared.

## Open Assumptions

- Real source data format is not confirmed yet.
- The first implementation will use sample map and asset data.
- The system will start as a web application for PC control-room use.
- Mobile field inspection is planned, but not part of the first prototype.
