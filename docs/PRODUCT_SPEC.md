# Personal Planner — Refined Product Specification

## 1. Product direction
A polished personal operating system for career, projects, fitness, reading, journaling, goals and useful discoveries. It must be professional, responsive and enjoyable to use without becoming visually noisy.

### Confirmed decisions
- Minimalist visual foundation with carefully chosen accent colours.
- Desktop and mobile support through a responsive installable PWA.
- Offline-first data with local persistence and Firebase cloud synchronisation.
- No planner push notifications.
- Smooth, purposeful animation throughout the product.
- GitHub integration for personal projects.

## 2. Design system
- Typography: Geist or Inter; strong hierarchy and readable body text.
- Layout: compact navigation, consistent spacing, clear grids and responsive cards.
- Surfaces: neutral background, subtle borders, restrained shadows and rounded corners.
- Colour: neutral base with semantic accents for categories, progress and status.
- Themes: light, dark and user-selectable accent colour.
- Mobile: bottom navigation or compact navigation drawer; touch-friendly controls.
- Accessibility: keyboard navigation, visible focus states, sufficient contrast and reduced-motion support.
- Use colourful, expressive cards selectively for daily metrics, reading and habit views, while keeping the overall application minimalist.

## 3. Main navigation
1. Dashboard
2. Calendar
3. Tasks & Work
4. Projects
5. Habits & Fitness
6. Reading
7. Journal
8. Goals & Vision
9. Save & Explore
10. Year in Review
11. Settings

## 4. Dashboard
A personalised daily home screen with:
- Greeting, date and a concise daily prompt.
- Circular daily completion indicator with animated count-up.
- Three priority tasks.
- Compact metric cards for habits, exercise, reading and work.
- Active project shortcuts and recent project activity.
- Quick capture field for tasks, ideas and resources.
- Upcoming calendar items and a short daily timeline.
- Seven-day activity chart and weekly progress.
- Optional assistant/notes side panel, collapsible on smaller screens; no autonomous actions without user confirmation.
- A year-at-a-glance activity strip made of daily dots, with tooltips and links to each date.

Dashboard cards should be configurable and reorderable. Keep the default view focused; secondary statistics can be expanded when needed.

## 5. Calendar
- Month, week and day views.
- Show tasks, work items, project milestones and personal events.
- Show a mood emoji on dates with journal entries.
- Indicate habit completion and reading activity without overcrowding date cells.
- Select a date to open its daily details: tasks, habits, journal and activity.
- Smooth month/week navigation and a clear current-day indicator.
- Filters to show or hide categories.

## 6. Tasks & Work
### Daily planning
- Three main priorities.
- Additional task list with completion state, due date and priority.
- Quick-capture inbox and ability to convert captured items into tasks.
- Optional recurring tasks and subtasks.
- Carry-forward for unfinished tasks.

### Career planning
- Monthly work goals.
- Skills to learn and learning progress.
- First 90-day job roadmap with milestones and review points.
- Weekly work review/reset.

## 7. Projects
Each personal project has a focused workspace.

### Project workspace
- Project name and short description.
- Project planning area.
- Architecture whiteboard supporting freehand drawing, shapes, arrows, connectors, text and sticky notes.
- Pan, zoom, selection, undo/redo and multiple boards per project.
- Simple project notes for design thoughts and decisions.
- Dated project entries so the user can record a session or update even when work is irregular.
- Browse project entries chronologically.

### GitHub integration
- Connect GitHub securely using OAuth.
- Link one or more repositories to a project.
- Show repository name, description, default branch and last activity.
- Browse recent commits, branches, issues, pull requests and releases.
- Show contribution activity and link relevant commits/issues to a project.
- Provide clear connection status and allow disconnect/revoke.
- Do not expose private repository data without explicit authorisation.

### Explicitly excluded from Projects
Do not add project status categories, target-date fields, technology-stack fields, progress-percentage fields, a Markdown editor, code-snippet manager, image/attachment manager, technical-documentation module, or structured “what I worked on / what I completed” activity fields. Keep project notes and dated entries simple.

## 8. Habits & Fitness
- Create and edit daily/weekly habits.
- Daily habit checklist with completion feedback.
- Exercise log for exercise type, sets, reps, distance and optional duration.
- Weekly/monthly progress charts.
- Streaks that respect planned rest days and avoid punishing missed days.
- Optional garden-style visualisation: completed habits nurture plants; growth is gradual and cosmetic, not a competitive pressure system.
- Levels and badges for meaningful consistency milestones.

## 9. Reading
- Personal bookshelf with planned, currently-reading and completed states.
- Page or minute tracking.
- Reading goals and progress indicators.
- Notes and favourite lines.
- Rating and short review.
- Reading history and monthly/annual statistics.
- Quick add and search for books.

## 10. Journal
- Daily text entry and mood selection.
- Calendar view with mood emoji on dates containing entries.
- Browse and search previous entries.
- Optional prompts for reflection, gratitude and weekly review.
- Save drafts locally and sync when online.

## 11. Goals & Vision
- Yearly goals and milestones.
- Goal categories such as career, personal, health, learning and creative work.
- Vision board with user-added images, captions and links.
- Progress updates and review notes.
- Levels and badges shared with the habit/achievement system.

## 12. Save & Explore — intelligent resource library
A structured library for saving useful discoveries from Reels, YouTube, websites, GitHub, articles, tutorials and product pages. It must process accessible content rather than merely bookmark a URL.

### Capture
- Paste a URL or use the device share sheet.
- Save canonical URL, title, source/site, thumbnail and publication date when available.
- Identify likely content type: social video, article, repository, tool, product, documentation or tutorial.
- Detect duplicate canonical URLs and offer to open/update the existing item.

### Process
- Extract accessible page text, metadata and available captions/transcripts.
- Generate a concise summary, key takeaways and practical use cases.
- Identify named tools, open-source alternatives, repositories and official websites when verifiable.
- Summarise notable features, requirements and limitations only when supported by the source or verified references.
- Suggest category and multiple tags; user can edit them.
- Show extraction confidence/source coverage and clearly mark unavailable content.
- Never invent details or claim to have watched a video when only metadata was accessible.
- If a platform blocks extraction or requires login, request a pasted caption/transcript or user-provided text; do not bypass access controls.

### Organise and act
- Categories: Open-source alternatives, Developer tools, AI/ML, Tutorials, Design, Productivity, Ideas and custom categories.
- Editable tags, full-text search and filters by category, tag, source and status.
- Status: Inbox, To explore, Trying, Useful, Archived.
- Personal notes, priority and optional estimated effort.
- Link a resource to a project.
- Convert a resource into a task or calendar item.
- Record the result after trying it: useful/not useful, observations and next step.
- Show saved date, last reviewed date and a revisit queue.

### Resource detail page
- Source preview and original URL.
- Extracted title and metadata.
- AI-generated summary and key takeaways.
- Mentioned tools with verified official links.
- Suggested/editable tags and category.
- User notes, exploration status and outcome.
- Related projects and tasks.

## 13. Weekly Reset
A guided review that the user starts manually:
- Review completed and unfinished tasks.
- Review habits, exercise and reading.
- Review project entries and GitHub activity.
- Reflect on what went well and what needs attention.
- Carry forward selected tasks.
- Set next week's priorities and habit targets.

## 14. Year in Review
Generate a personal annual summary using recorded data:
- Tasks completed and work goals reviewed.
- Habit consistency and exercise statistics.
- Books and pages/minutes read.
- Journal entries and mood distribution.
- Project activity and GitHub contribution highlights.
- Resources saved and explored.
- Goals achieved and milestones reached.
- A shareable/exportable annual report; user controls what is included.

## 15. Animation and interaction direction
The reference videos use lively, expressive cards, a large animated daily focal element, metric counters, a colourful day timeline, animated calendar transitions and a garden-style habit experience. Use those interaction ideas while preserving the chosen professional minimalist design.

### Global motion
- Route transitions: short fade/slide, 180–260 ms.
- Section/card entrance: staggered fade-up, 220–360 ms; avoid replaying on every tiny state update.
- Sidebar: animated active indicator, smooth collapse/expand and restrained hover states.
- Buttons: subtle press scale and focus feedback.
- Modals/drawers: scale + fade, 160–220 ms.
- Toasts: short slide/fade; no intrusive alerts.
- Skeleton loading: gentle shimmer only while loading.

### Dashboard motion
- Daily progress ring: smooth stroke animation and count-up number.
- Metric cards: staggered entrance, animated values and progress bars.
- Daily timeline: task blocks appear with a short fade/slide; current-time marker moves only when the view is open.
- Weekly bars/line charts: animate from baseline on first view, then update smoothly.
- Year activity dots: sequential subtle reveal on first load; hover/tap tooltip.
- Quick capture: input expands smoothly and saved item transitions into the inbox.

### Feature-specific motion
- Calendar: sliding month transition, selected-date morph/highlight, subtle event chips and mood emoji pop-in.
- Tasks: satisfying checkbox tick, brief completion burst, completed row collapse only when user chooses; undo available.
- Habits: progress fill, streak counter tick and optional plant growth stages.
- Fitness: animated rep/distance counters and chart transitions.
- Reading: page progress fill, book-cover card hover and bookshelf state transition.
- Journal: gentle mood selection feedback and date-to-entry transition.
- Projects: smooth whiteboard pan/zoom, selection handles, connector drawing and subtle drag/drop feedback; no decorative motion over the canvas.
- GitHub: commit/activity timeline reveal and status refresh indicator.
- Save & Explore: capture confirmation, processing progress steps, tag chips appearing, resource card reveal and status transition.
- Goals: milestone progress animation and restrained badge unlock sequence.
- Year in Review: sequential statistic reveal and chart storytelling.

### Motion quality rules
- Use Motion for React for coordinated UI transitions; use CSS transitions for simple hover/focus states.
- Use spring motion for selected interactions (navigation indicator, cards, toggles), not everywhere.
- Avoid constant pulsing, bouncing, parallax overload or autoplaying decorative loops.
- Respect `prefers-reduced-motion`; provide instant state changes when reduced motion is enabled.
- Keep animation performant on mid-range mobile devices; animate transform and opacity where possible.
- Make every animation communicate hierarchy, feedback or continuity.

## 16. Technical architecture
- Frontend: React + Vite + TypeScript.
- Styling: Tailwind CSS with a small design-token system.
- Animation: Motion for React.
- Icons: Lucide.
- Charts: Recharts.
- Whiteboard: Excalidraw (embedded per project).
- Local database: IndexedDB (e.g. Dexie) for offline-first structured data.
- Authentication: Firebase Auth.
- Cloud sync: Firestore with a deliberate sync queue and conflict strategy.
- Files: local cache plus Firebase Storage only where needed; monitor free-tier quotas.
- GitHub: GitHub OAuth/App integration with least-privilege scopes.
- PWA: service worker, installability and offline shell.
- Backend processing: a small API/worker for link extraction and AI enrichment; use source-accessible metadata/transcripts and show failures honestly.

## 17. Data and sync principles
- Local writes should feel instant and work offline.
- Queue cloud changes and retry safely when online.
- Use stable IDs, timestamps and tombstones for deletion sync.
- Define conflict handling for simultaneous edits; do not silently overwrite user content.
- Avoid unnecessary realtime listeners and repeated Firestore reads to stay within free-tier limits.
- Keep GitHub tokens and any AI/provider credentials server-side; never store secrets in the browser.
- Provide user-controlled export and deletion.

## 18. Suggested delivery phases
1. Design system, responsive shell, navigation, themes and local database.
2. Dashboard, tasks, calendar and quick capture.
3. Habits, fitness, reading and journal.
4. Projects, whiteboard, dated entries and GitHub integration.
5. Save & Explore capture, extraction, enrichment, tags and workflows.
6. Goals, weekly reset, achievements and Year in Review.
7. Firebase sync, PWA/offline testing, accessibility, performance and animation polish.

## 19. Acceptance criteria
- Every core section works on desktop and mobile.
- Core planning and journal actions work offline and sync later.
- A journal mood emoji appears on its calendar date.
- Rest days are handled fairly by streak calculations.
- A project can contain multiple whiteboards, simple notes and dated entries.
- GitHub repositories can be linked and relevant activity viewed with permission.
- Save & Explore produces structured, source-grounded information, not just a saved URL.
- Every animation is purposeful, performant and reduced-motion aware.
- No notifications are sent by the planner.
