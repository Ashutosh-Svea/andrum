# ANDRUM Design Guidelines

## Brand Identity

**Aesthetic Direction**: **Warm Minimalism with Grounded Presence**
- Not spa-like or precious—this is for real work environments
- Bold, clear hierarchy with generous breathing room
- Warm neutrals with earthy anchor tones (not clinical white/purple)
- Human without being performative; calm without being passive
- Typography that feels steady and trustworthy, not trendy

**Memorable Element**: The app responds to TIME—status changes throughout the workday without user input. The interface quietly knows where you are in your day.

---

## Navigation Architecture

**Root Navigation**: Tab Navigation (4 tabs)
1. **Home** (Companion/Day Flow)
2. **Situations** (On-demand support)
3. **Sound** (Quick access to soundscapes)
4. **Phrases** (Boundary language bank)

**Modal Screens**: Settings, Practice Detail, History

---

## Screen Specifications

### 1. Home Screen
**Purpose**: Orientation and contextual action based on time of day

**Layout**:
- **Header**: Transparent, no buttons
- **Content**: Scrollable
- **Safe Area**: Top inset = headerHeight + Spacing.xl, Bottom inset = tabBarHeight + Spacing.xl

**Components**:
- **Status card** (top): "Workday: Active" or "Clocked Out" + current time block (Morning/Focus/Lunch/Afternoon/End of Day)
- **Primary action button** (large, centered): Changes based on time—"Clock In", "Take a Break", "Calm Lunch", "Clock Out"
- **Quick access cards** (3 small cards below): "What's happening?", "Sound", "Phrases"
- **History summary** (bottom): "3 practices today" with subtle link to full history

**Empty State**: First-time user sees "Set Your Workday" onboarding card

---

### 2. Situations Screen
**Purpose**: User-driven support for specific work moments

**Layout**:
- **Header**: Default navigation with title "What's happening?"
- **Content**: Scrollable list
- **Safe Area**: Top inset = Spacing.xl, Bottom inset = tabBarHeight + Spacing.xl

**Components**:
- **Category sections** with collapsible headers:
  - Social (Fika, Meetings, Presenting, Entering a room)
  - Regulation (Overstimulated, Anxious, Frozen, Wired/tired)
  - Boosting (Before meeting, Before delivery, Before confrontation)
  - Soothing (After heady meeting, After high mental load, After angry customer)
  - Resetting (Boundary crossed, Aggressive coworker, Space invaded)
  - Sovereignty (Posture check, Body scan, Space awareness)
- Each situation is a tappable card with title only (no preview text)

**Empty State**: Not applicable (always has content)

---

### 3. Sound & Movement Screen
**Purpose**: Standalone soundscapes with minimal movement cues

**Layout**:
- **Header**: Default navigation with title "Sound & Movement"
- **Content**: Scrollable list
- **Safe Area**: Top inset = Spacing.xl, Bottom inset = tabBarHeight + Spacing.xl

**Components**:
- **Sound category cards** (5 total):
  - Release / Discharge
  - Soothe / Downshift
  - Ground / Contain
  - Activate / Prepare
  - Neutral Focus
- Each card shows duration (1-3 min) and one-sentence movement cue
- Tapping opens full-screen player with large STOP button

**Empty State**: Not applicable (always has content)

---

### 4. Phrase Bank Screen
**Purpose**: Boundary language for workplace situations

**Layout**:
- **Header**: Custom with language toggle (EN/SV) and search icon
- **Content**: Scrollable list
- **Safe Area**: Top inset = Spacing.xl, Bottom inset = tabBarHeight + Spacing.xl

**Components**:
- **Category sections**:
  - Asking for time
  - Saying no
  - Setting limits
  - Clarifying expectations
  - Ending conversations
- Each phrase card shows text with tone label (Neutral/Polite/Firm/Minimal) and copy button
- Tapping card expands to show all tone variations

**Empty State**: Not applicable (always has content)

---

### 5. Practice Detail Screen (Modal)
**Purpose**: Guided text-based practice with optional soundscape

**Layout**:
- **Header**: Custom with close button (left), practice title (center), no right button
- **Content**: Scrollable
- **Safe Area**: Top inset = Spacing.xl, Bottom inset = insets.bottom + Spacing.xl

**Components**:
- **Practice text** (centered, large, readable)
- **Placeholder audio player** (if soundscape available): `<audio>` tag with play/pause/stop
- **Timer** (subtle, top-right): Shows remaining time (1-3 min)
- **Completion button** (bottom): "Complete Practice"

---

### 6. Settings Screen (Modal)
**Purpose**: Configure work hours, preferences, companion mode

**Layout**:
- **Header**: Default with close button (left)
- **Content**: Scrollable form
- **Safe Area**: Top inset = Spacing.xl, Bottom inset = insets.bottom + Spacing.xl

**Components**:
- Work start time (time picker)
- Work end time (time picker)
- Lunch time + duration (time picker + duration picker)
- Language preference (EN/SV toggle)
- Companion mode (on/off switch)
- Notification preferences (on/off switch)

---

### 7. History Screen (Modal)
**Purpose**: Review completed practices

**Layout**:
- **Header**: Default with close button (left)
- **Content**: Scrollable list grouped by date
- **Safe Area**: Top inset = Spacing.xl, Bottom inset = insets.bottom + Spacing.xl

**Components**:
- Practices grouped by date (Today, Yesterday, This Week)
- Each item shows practice name, time completed, duration
- **No metrics, no streaks, no graphs**

**Empty State**: Illustration (empty-history.png) with text: "Space will appear here as you practice."

---

## Color Palette

**Primary**: #5C4A3A (Warm brown—grounded, earthy, steady)
**Secondary**: #8B7355 (Lighter earth tone for secondary actions)
**Background**: #F9F7F4 (Warm off-white, not clinical)
**Surface**: #FFFFFF (Cards, overlays)
**Text Primary**: #2A2420 (Deep warm black)
**Text Secondary**: #6B5E52 (Muted brown)
**Text Tertiary**: #9B8E82 (Very muted for hints)
**Border**: #E5DFD8 (Subtle, warm)
**Success**: #5A7A5A (Muted green—completion, not celebration)
**Alert**: #A0665C (Muted terracotta—gentle warning)

**Accent for Time Blocks**: 
- Morning: #D4A574 (Warm gold)
- Focus: #7A8C8A (Sage green)
- Lunch: #C9A882 (Warm tan)
- Afternoon: #9B8E7D (Muted brown)
- End of Day: #6B5E52 (Deep muted)

---

## Typography

**Primary Font**: **Inter** (system-like, highly legible, neutral warmth)
**Accent/Display Font**: **Fraunces** (serif for practice titles only—adds gravitas without decoration)

**Type Scale**:
- **Hero** (Primary action button): Fraunces, 24px, SemiBold
- **Title** (Screen headers): Inter, 20px, SemiBold
- **Practice Text** (Body in practices): Fraunces, 18px, Regular, line-height 1.6
- **Body**: Inter, 16px, Regular
- **Small**: Inter, 14px, Regular
- **Caption**: Inter, 12px, Regular, Text Secondary

---

## Visual Design

- All touchable elements have subtle scale-down on press (0.97 scale)
- Use rounded corners (12px for cards, 24px for primary button, 8px for small buttons)
- No harsh drop shadows—use subtle borders (1px, Border color) for elevation
- Floating action buttons (if used): shadowOffset {width: 0, height: 2}, shadowOpacity 0.10, shadowRadius 2
- Icons: Feather icons from @expo/vector-icons in Text Primary or Text Secondary color
- **NO EMOJIS** in the interface

---

## Assets to Generate

1. **icon.png** - App icon: Minimalist circular shape suggesting breath or pause (warm brown on cream background)
   - **WHERE USED**: Device home screen

2. **splash-icon.png** - Splash screen: Same as app icon, centered
   - **WHERE USED**: App launch screen

3. **empty-history.png** - Illustration: Open hands or gentle abstract shape suggesting space
   - **WHERE USED**: History screen when no practices completed

4. **avatar-preset.png** - Simple, warm geometric avatar
   - **WHERE USED**: Settings screen (user profile placeholder)

5. **onboarding-space.png** - Abstract illustration showing pause/breath concept (warm neutrals)
   - **WHERE USED**: First-time user onboarding screen

**Asset Style**: Minimal, abstract, warm earth tones, not literal or cartoonish. Think organic shapes, breathing room, gentle geometry.