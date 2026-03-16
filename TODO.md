# Thanawya Amma Year 3 Planner - Development Roadmap

## Project Overview

Build a responsive scheduling planner for Thanawya Amma Year 3 students to manage track-specific subjects, plan study sessions, and schedule private tutoring slots.

---

## Phase 1: Foundation & Data Structure

### 1.1 Setup Project Structure

- [ ] Create folder structure: `css/`, `js/`, `assets/`
- [ ] Create `index.html` with semantic HTML5 structure
- [ ] Initialize `app.js` as main entry point
- [ ] Create modular JS files: `calendar.js`, `todoList.js`, `sessions.js`
- [ ] Create `style.css` with Apple-inspired minimalist design system

**Acceptance Criteria:**

- Project loads without errors
- Folder structure matches planned layout
- All JS files are properly imported in HTML

---

### 1.2 Define Data Model & localStorage

- [ ] Create data structure for tracks, subjects, todos, and sessions
- [ ] Implement `localStorage` get/set helper functions
- [ ] Create initial data hydration (check localStorage, use defaults if empty)
- [ ] Implement data persistence utility functions

**Data Structure:**

```javascript
{
  selectedTrack: 'science' | 'mathematics' | 'literature',
  todos: {
    [subject]: [
      { id: UUID, text: string, completed: boolean, createdAt: timestamp }
    ]
  },
  sessions: [
    {
      id: UUID,
      subject: string,
      date: YYYY-MM-DD,
      startTime: HH:MM,
      duration: number (minutes),
      tutorName: string (optional),
      notes: string (optional),
      createdAt: timestamp
    }
  ]
}
```

**Acceptance Criteria:**

- Data persists after page refresh
- localStorage keys are consistent across app
- No data loss on browser restart

---

## Phase 2: Track Selection & Subject Filtering

### 2.1 Create Track Selection UI

- [ ] Build track selection component with three radio buttons or toggle buttons
- [ ] Style for Apple-like minimalist design
- [ ] Add visual feedback (active state styling)
- [ ] Make responsive for mobile/tablet/desktop

**Track Options:**

- Science Track (Arabic, English, Math, Chemistry, Physics)
- Mathematics Track (Arabic, English, Math, Chemistry, Physics)
- Literature Track (Arabic, English, History, Geography, Philosophy)

**Acceptance Criteria:**

- User can select track
- Selected track is visually highlighted
- Selection persists in localStorage
- No console errors

### 2.2 Implement Track-Subject Mapping

- [ ] Create constants for track-subject relationships
- [ ] Build subject filtering logic based on selected track
- [ ] Display filtered subjects in UI
- [ ] Update subjects when track changes

**Acceptance Criteria:**

- Correct subjects display for each track
- Subjects update dynamically when track changes
- All 5 subjects per track are listed

---

## Phase 3: To-Do List Management

### 3.1 Build To-Do List UI

- [ ] Create collapsible subject sections
- [ ] Design input field for adding new to-dos
- [ ] Create to-do item display with complete/delete buttons
- [ ] Style strikethrough for completed items
- [ ] Make responsive layout

**Acceptance Criteria:**

- All subjects are visible as collapsed sections
- Sections expand/collapse smoothly
- Input field is accessible for each subject

### 3.2 Implement To-Do CRUD Operations

- [ ] Build "Add To-Do" function (insert into data model + UI)
- [ ] Build "Mark Complete" function (toggle completion status)
- [ ] Build "Delete To-Do" function (remove from data model + UI)
- [ ] Build "Edit To-Do" function (update text)
- [ ] Persist all changes to localStorage

**Acceptance Criteria:**

- New to-dos are added successfully
- Completion status toggles correctly
- Strikethrough is applied to completed items
- Deleted to-dos are removed from UI and storage
- All data persists after page refresh

### 3.3 Add Timestamps & Sorting

- [ ] Add creation timestamp to each to-do
- [ ] Sort to-dos by creation date (newest first)
- [ ] Display creation date (optional: human-readable format)

**Acceptance Criteria:**

- To-dos appear in correct order
- Timestamps are stored in data model

---

## Phase 4: Calendar View

### 4.1 Build Calendar Grid Component

- [ ] Create monthly calendar grid (7 columns for days of week)
- [ ] Display current month with proper day alignment
- [ ] Add month/year header with navigation (prev/next)
- [ ] Style day headers (Sun-Sat)
- [ ] Make responsive for mobile (single column fallback)

**Acceptance Criteria:**

- Calendar displays correct month
- Days align to correct weekday column
- Calendar is readable on mobile
- Navigation between months works

### 4.2 Implement Session Display on Calendar

- [ ] Show session count badge on days with sessions
- [ ] Color-code sessions by subject (assign unique color per subject)
- [ ] Click day to view/manage sessions for that day
- [ ] Display session details on hover (optional popup)

**Acceptance Criteria:**

- Sessions appear on correct calendar dates
- Color coding is consistent across app
- Session count badges display correctly
- Clicking a day opens session management interface

### 4.3 Add Day Click Handler & Modal

- [ ] Create modal/overlay for viewing sessions on a selected day
- [ ] Show all sessions for that day
- [ ] Provide "Add Session" button in modal
- [ ] Provide inline edit/delete buttons for each session
- [ ] Close modal on background click or close button

**Acceptance Criteria:**

- Clicking a day opens modal
- Modal displays all sessions for that day
- Modal can be closed
- Buttons are visible and functional

---

## Phase 5: List View

### 5.1 Build Session List Component

- [ ] Create chronological list of all sessions
- [ ] Display: date, time, duration, subject, tutor name
- [ ] Sort by date (earliest first)
- [ ] Make responsive (single column on mobile)

**Acceptance Criteria:**

- All sessions appear in list
- Sessions are sorted chronologically
- Layout is readable on mobile

### 5.2 Add List View Controls

- [ ] Implement toggle between calendar and list views
- [ ] Add filter options (by subject, by date range)
- [ ] Add sorting options (date ascending/descending, subject)
- [ ] Keep selected view preference in localStorage

**Acceptance Criteria:**

- User can switch between views
- View preference persists
- Filters update list correctly
- Sorting works as expected

### 5.3 Add Edit/Delete Actions in List

- [ ] Add edit button for each session
- [ ] Add delete button for each session
- [ ] Implement inline edit or modal form
- [ ] Update calendar when list item is modified

**Acceptance Criteria:**

- Edit opens form with pre-filled values
- Delete removes session from list and storage
- Calendar updates reflected in list view
- No data inconsistencies

---

## Phase 6: Session Scheduling Modal

### 6.1 Build Session Scheduling Form

- [ ] Create modal/overlay for adding/editing sessions
- [ ] Add form fields:
  - Subject dropdown (populated from track subjects)
  - Date picker (date input with validation)
  - Start time picker (time input or custom picker)
  - Duration input (minutes, validation: 15-180 min)
  - Tutor name (optional text field)
  - Notes (optional textarea)
- [ ] Style form with clear labels and spacing
- [ ] Make responsive for mobile

**Acceptance Criteria:**

- Form fields are accessible and labeled
- Dropdown shows correct subjects for selected track
- Date and time pickers work on all browsers
- Form validation shows error messages

### 6.2 Implement Form Validation

- [ ] Validate required fields (subject, date, start time, duration)
- [ ] Validate date is not in past
- [ ] Validate duration is between 15-180 minutes
- [ ] Validate time format (HH:MM format)
- [ ] Show error messages for invalid inputs

**Acceptance Criteria:**

- Invalid inputs show error messages
- Form cannot be submitted with missing required fields
- Date cannot be in the past
- Duration validation works

### 6.3 Implement Session Create/Update

- [ ] Collect form data and create session object
- [ ] Generate unique ID for new sessions
- [ ] Add session to data model
- [ ] Persist to localStorage
- [ ] Update both calendar and list views
- [ ] Close modal on successful submission
- [ ] Show success message (toast or brief notification)

**Acceptance Criteria:**

- New sessions are created and stored
- Session appears in calendar and list views
- Modal closes after submission
- Data persists after page refresh
- Editing updates existing session (not creating duplicate)

---

## Phase 7: UI/UX Polish

### 7.1 Design System & Styling

- [ ] Create CSS variables for colors (Apple-inspired palette)
- [ ] Define typography hierarchy (headings, body text, labels)
- [ ] Create spacing system (padding, margins, gaps)
- [ ] Design component styles (buttons, inputs, cards, modals)
- [ ] Create color palette for subject coding

**Color Palette (Example - Adjust as needed):**

- Primary: #007AFF (Apple Blue)
- Secondary: #5AC8FA (Light Blue)
- Accent: #F5A623 (Orange)
- Background: #F5F5F7 (Light Gray)
- Text: #1D1D1D (Dark Gray)
- Borders: #E5E5EA (Light Gray)
- Subject Colors: 5 distinct colors for 5 subjects

**Acceptance Criteria:**

- Colors are consistent across all components
- Typography is clear and readable
- Spacing is balanced
- No hardcoded color values in HTML (all in CSS)

### 7.2 Responsive Design

- [ ] Test layout on mobile (375px width)
- [ ] Test layout on tablet (768px width)
- [ ] Test layout on desktop (1920px width)
- [ ] Use CSS Grid/Flexbox for responsive layouts
- [ ] Ensure touch targets are 44x44px minimum on mobile

**Acceptance Criteria:**

- App is usable on all screen sizes
- No horizontal scrolling on mobile
- All buttons are touch-friendly (44x44px min)
- Text is readable without zoom

### 7.3 Smooth Transitions & Hover Effects

- [ ] Add CSS transitions for all interactive elements
- [ ] Implement hover states for buttons and links
- [ ] Add smooth modal open/close animations
- [ ] Add smooth expand/collapse for collapsible sections
- [ ] Add smooth calendar month transitions

**Acceptance Criteria:**

- All transitions are smooth (300-500ms)
- Hover effects provide visual feedback
- No jarring or choppy animations
- Animations don't interfere with usability

### 7.4 Accessibility

- [ ] Ensure semantic HTML (proper heading hierarchy, landmark elements)
- [ ] Add ARIA labels where appropriate
- [ ] Ensure keyboard navigation works (Tab through all inputs)
- [ ] Ensure sufficient color contrast (WCAG AA level)
- [ ] Test with screen reader (optional)

**Acceptance Criteria:**

- Keyboard navigation works
- ARIA labels present where needed
- Color contrast meets WCAG AA standards
- No accessibility warnings in dev tools

---

## Phase 8: Testing & Refinement

### 8.1 Functional Testing

- [ ] Test all CRUD operations (Create, Read, Update, Delete)
- [ ] Test data persistence across page refreshes
- [ ] Test calendar date alignment for multiple months
- [ ] Test session filtering and sorting
- [ ] Test form validation with edge cases
- [ ] Test modal open/close from multiple triggers

**Acceptance Criteria:**

- All features work as specified
- No data loss
- No console errors
- Edge cases handled gracefully

### 8.2 Browser Compatibility

- [ ] Test on Chrome/Chromium
- [ ] Test on Firefox
- [ ] Test on Safari
- [ ] Test on Edge
- [ ] Test on mobile browsers (iOS Safari, Chrome Mobile)

**Acceptance Criteria:**

- App functions on all major browsers
- No browser-specific bugs
- Date/time pickers work across browsers

### 8.3 Performance Optimization

- [ ] Minimize CSS file size
- [ ] Minimize JS file size
- [ ] Optimize for fast page load
- [ ] Check for memory leaks (event listeners cleanup)
- [ ] Profile for performance bottlenecks

**Acceptance Criteria:**

- Page loads within 3 seconds
- Smooth scroll/interaction (60 FPS)
- No memory leaks

### 8.4 Edge Case Handling

- [ ] Handle empty state (no sessions, no todos)
- [ ] Handle localStorage quota exceeded
- [ ] Handle very long input strings
- [ ] Handle daylight saving time transitions
- [ ] Handle browser back/forward navigation

**Acceptance Criteria:**

- App gracefully handles all edge cases
- No crashes or undefined behavior
- User is informed of any limitations

---

## Phase 9: Documentation & Deployment

### 9.1 Code Documentation

- [ ] Add inline comments for complex logic
- [ ] Create function documentation (JSDoc style)
- [ ] Document data model and structure
- [ ] Create setup instructions in README.md

**Acceptance Criteria:**

- Code is readable and maintainable
- Functions have clear purpose
- README has setup instructions

### 9.2 User Documentation

- [ ] Create user guide (how to use each feature)
- [ ] Create keyboard shortcut reference
- [ ] Add help tooltips in UI (optional)
- [ ] Create FAQ section

**Acceptance Criteria:**

- Users can understand how to use the app
- All features are documented

### 9.3 Deployment

- [ ] Build and minify CSS/JS
- [ ] Deploy to hosting (GitHub Pages, Netlify, etc.)
- [ ] Test deployed version
- [ ] Create landing page (optional)

**Acceptance Criteria:**

- App is live and accessible
- Deployed version works correctly

---

## Final Acceptance Criteria Checklist

### Core Feature Requirements

- [ ] Track selection works and persists
- [ ] Subjects filter correctly per track
- [ ] To-do items can be added/edited/deleted per subject
- [ ] Calendar view displays sessions with color coding
- [ ] List view shows all sessions chronologically
- [ ] Session modal allows scheduling with all required fields
- [ ] All data persists after page refresh
- [ ] Responsive on mobile, tablet, desktop
- [ ] No console errors

### Quality Requirements

- [ ] Code is clean and well-organized
- [ ] No hardcoded values (all in CSS variables)
- [ ] All functions have clear purpose and documentation
- [ ] All user interactions have visual feedback
- [ ] App is accessible (keyboard navigation, ARIA labels)

### Deployment Requirements

- [ ] App deployed and publicly accessible
- [ ] Documentation complete
- [ ] All major browsers tested
- [ ] Performance acceptable (page load < 3s)

---

## Notes for Contributors & AI Agents

1. **Priority Order:** Dependencies are listed - complete phases in order
2. **Testing:** Each task has acceptance criteria - verify before moving to next
3. **Data Model:** Keep data structure consistent throughout
4. **localStorage:** Always sync UI changes with storage
5. **Responsive Design:** Test mobile-first approach
6. **No Framework:** Use Plain JavaScript/CSS (no libraries)
7. **Color Coding:** Define subject colors early and reference consistently
8. **Timezone Handling:** Consider timezone when storing/displaying dates and times

---

## Contributors Guide

### Before Starting

1. Read this entire TODO.md
2. Review the data model in Section 1.2
3. Check the folder structure in the Project Overview
4. Ask questions if requirements are unclear

### When Starting a Task

1. Find the task in this list
2. Read the full description and acceptance criteria
3. Check dependencies (other tasks that must be completed first)
4. Create a branch or work in isolation
5. Verify all acceptance criteria before marking complete

### When Submitting Work

1. Verify acceptance criteria are met
2. Test on multiple screen sizes
3. Check browser console for errors
4. Ensure localStorage persistence works
5. Create a pull request with clear description

---

**Project Start Date:** [DATE TO BE FILLED]
**Target Completion Date:** [DATE TO BE FILLED]
**Current Phase:** Phase 1 - Foundation
**Last Updated:** [DATE TO BE FILLED]
