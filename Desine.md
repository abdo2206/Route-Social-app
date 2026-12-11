# DESIGN.md — Social Media Platform

> A modern, minimalist social media platform built around a clean flat design system, intuitive navigation, and content-focused user experience.

---

# 1. Design Overview

## Design Direction

- **Style:** Flat UI / Minimalist / Modern.
- **Visual Identity:** Professional, clean, simple, and recognizable.
- **Primary Brand Color:** `#032881`.
- **Main Background:** White and light neutral colors.
- **Typography:** Inter.
- **Icon Library:** Lucide Icons.
- **Design Approach:** Content-first, spacious layouts, consistent components.

## Core Principles

1. Keep the interface simple and visually clean.
2. Avoid unnecessary gradients and decorative effects.
3. Avoid excessive shadows, borders, and animations.
4. Use consistent spacing and typography.
5. Prioritize readability and accessibility.
6. Make all components reusable.
7. Maintain a consistent experience across desktop, tablet, and mobile.
8. Use the primary brand color consistently.
9. Keep interactions intuitive and predictable.
10. Design only features supported by the existing API.

---

# 2. Color System

## Primary Palette

| Token | Color | Hex |
|---|---|---|
| Primary | Blue | `#032881` |
| Primary Hover | Deep Blue | `#062F96` |
| Primary Light | Light Blue | `#EAF0FF` |
| Secondary | Indigo | `#4263EB` |
| White | White | `#FFFFFF` |
| Background | Off White | `#F8FAFC` |

## Neutral Palette

| Token | Color | Hex |
|---|---|---|
| Text Primary | Dark Navy | `#172033` |
| Text Secondary | Slate | `#64748B` |
| Text Muted | Gray | `#94A3B8` |
| Border | Light Gray | `#E5EAF2` |
| Surface | White | `#FFFFFF` |
| Disabled | Pale Gray | `#CBD5E1` |

## Semantic Colors

| Token | Color | Hex |
|---|---|---|
| Success | Green | `#16A36A` |
| Danger | Red | `#E5484D` |
| Warning | Amber | `#E9A23B` |
| Info | Sky Blue | `#2695D8` |

## Color Usage Rules

- Use `#032881` for primary actions, active navigation, and important interactive elements.
- Use white for cards, forms, and content surfaces.
- Use `#F8FAFC` for the main application background.
- Use neutral colors for secondary text and borders.
- Use semantic colors only for relevant statuses and feedback.
- Avoid introducing too many competing accent colors.

---

# 3. Typography

## Font Family

Primary: **Inter**

Alternatives:
- Plus Jakarta Sans
- DM Sans

## Typography Scale

| Element | Size | Weight |
|---|---|---|
| Page Heading | 28–32px | 700 |
| Section Heading | 20–24px | 600 |
| Card Heading | 16–18px | 600 |
| Body Text | 14–16px | 400 |
| Secondary Text | 13–14px | 400 |
| Caption | 12px | 400 |
| Button | 14px | 600 |

## Typography Rules

- Use clear visual hierarchy.
- Avoid unnecessarily large headings.
- Maintain comfortable line heights.
- Use consistent font weights.
- Keep paragraphs readable and appropriately spaced.

---

# 4. Layout System

## Desktop Layout

Use a three-column layout.

### Left Sidebar

Contains:
- Brand Logo
- Home
- Explore
- Bookmarks
- Profile
- Notifications
- Change Password

### Main Content

Contains:
- Page heading
- Page-specific content
- Post feed
- Post details
- Comments and replies
- User profiles

### Right Sidebar

Contains:
- Follow Suggestions

The right sidebar should remain simple and secondary to the main content.

## Tablet Layout

- Two-column layout.
- Collapsible or compact left navigation.
- Hide the right sidebar when space is limited.
- Maintain readable content widths.

## Mobile Layout

- Single-column layout.
- Compact top navigation.
- Bottom navigation bar.
- Full-width post cards.
- Simplified profile layouts.
- Comfortable touch targets.

## Suggested Dimensions

| Element | Size |
|---|---|
| Desktop Sidebar | 240px |
| Compact Sidebar | 76px |
| Right Sidebar | 280px |
| Main Content Max Width | 680px |
| Header Height | 64px |
| Mobile Navigation | 64px |
| Post Card Radius | 12px |

---

# 5. Spacing & Border Radius

## Spacing Scale

| Token | Value |
|---|---|
| XS | 4px |
| SM | 8px |
| MD | 16px |
| LG | 24px |
| XL | 32px |
| 2XL | 48px |
| 3XL | 64px |

## Border Radius

| Token | Value |
|---|---|
| Small | 6px |
| Medium | 10px |
| Large | 14px |
| Extra Large | 18px |
| Full | 9999px |

## Borders & Shadows

- Use 1px subtle borders.
- Avoid heavy card shadows.
- Use subtle shadows only when needed.
- Prefer visual separation through spacing and backgrounds.

---

# 6. Application Scope

The application must follow the existing API endpoints.

**Only implement the following four modules:**

1. Users & Authentication
2. Posts
3. Comments & Replies
4. Notifications

Do not introduce additional backend modules or unsupported functionality.

---

# 7. Authentication & Users

## Pages

### Sign In
- Email input.
- Password input.
- Sign In button.
- Link to Sign Up.

### Sign Up
- Required registration fields supported by the API.
- Form validation.
- Sign Up button.
- Link to Sign In.

### Change Password
- Current password.
- New password.
- Confirm password (frontend validation).
- Save Changes button.

### My Profile
- Profile photo.
- Display name.
- Username.
- Bio and other available profile fields.
- Followers information.
- Following information.
- User posts.

### User Profile
- Profile information.
- Profile photo.
- Follow / Unfollow button.
- Followers and following information.
- User posts.

### Bookmarks
- List of bookmarked posts.
- Reuse the shared PostCard component.

### Follow Suggestions
- Suggested user cards.
- User avatar.
- Display name.
- Username.
- Follow button.

## Components

- `SignupForm`
- `SigninForm`
- `ChangePasswordForm`
- `ProfileHeader`
- `ProfilePhotoUpload`
- `UserAvatar`
- `UserCard`
- `FollowButton`
- `FollowersInfo`
- `BookmarksList`
- `FollowSuggestions`
- `UserPosts`

## Supported Functionality

- Signup.
- Signin.
- Change password.
- Upload profile photo.
- Get my profile.
- Get bookmarks.
- Get follow suggestions.
- Get another user's profile.
- Follow and unfollow users.
- Get user posts.

---

# 8. Posts

## Pages

### Home Feed
- Display personalized posts.
- Create Post component.
- Post cards.
- Post interactions.

### Explore / All Posts
- Display all available posts.
- Reuse PostCard component.

### Single Post
- Full post content.
- Post media.
- Post author information.
- Like information.
- Comments section.

### Create Post
- Post content input.
- Media inputs only if supported by the API.
- Publish button.

### Edit Post
- Existing post content.
- Update button.
- Cancel action.

## Components

- `PostsFeed`
- `PostCard`
- `PostHeader`
- `PostContent`
- `PostMedia`
- `PostActions`
- `CreatePostForm`
- `EditPostForm`
- `PostLikes`
- `LikeButton`
- `BookmarkButton`
- `SharePostButton`
- `PostMenu`

## Supported Functionality

- Get all posts.
- Get home feed.
- Create post.
- Get single post.
- Get post likes.
- Update post.
- Delete post.
- Like and unlike post.
- Bookmark and unbookmark post.
- Share post.

---

# 9. Comments & Replies

## Comments Section

Display comments associated with a post.

### Comment Card

Each comment should contain:
- User avatar.
- Username.
- Comment content.
- Timestamp if available.
- Like action.
- Reply action.
- More actions menu.

### Replies

Display replies under their parent comment.

Use indentation or a subtle vertical connector to distinguish replies from regular comments.

## Components

- `CommentsSection`
- `CommentList`
- `CommentCard`
- `CommentForm`
- `ReplyCard`
- `ReplyForm`
- `RepliesList`
- `CommentActions`
- `CommentLikeButton`

## Supported Functionality

- Get post comments.
- Create comment.
- Get comment replies.
- Create reply.
- Update comment.
- Delete comment.
- Like and unlike comment.

---

# 10. Notifications

## Notifications Page

Display a chronological list of notifications based on the API response.

### Notification Item

Each notification should support the information available from the API.

Possible visual elements:
- User avatar when available.
- Notification message.
- Related post information when available.
- Timestamp when available.
- Read / unread indicator.

### Components

- `NotificationList`
- `NotificationItem`
- `NotificationBadge`
- `UnreadCount`
- `MarkAsReadButton`
- `MarkAllAsReadButton`

## Supported Functionality

- Get notifications.
- Get unread count.
- Mark notification as read.
- Mark all notifications as read.

## Visual States

- Unread: Subtle light-blue background.
- Read: White background.
- Hover: Slight neutral background change.

Do not introduce push notifications, WebSockets, or real-time notification infrastructure unless separately supported.

---

# 11. Navigation & Routing

## Main Navigation

| Navigation | Route |
|---|---|
| Home | `/` |
| Explore | `/explore` |
| Bookmarks | `/bookmarks` |
| My Profile | `/profile` |
| User Profile | `/profile/:userId` |
| Notifications | `/notifications` |
| Change Password | `/settings/password` |
| Single Post | `/posts/:postId` |

## Authentication Routes

| Page | Route |
|---|---|
| Sign In | `/signin` |
| Sign Up | `/signup` |

## Navigation Behavior

- Highlight the active navigation item.
- Use consistent icons.
- Keep navigation labels short.
- Provide mobile bottom navigation.
- Hide authenticated application navigation on authentication pages.
- Protect authenticated routes according to the authentication mechanism.

---

# 12. Reusable UI Components

Build reusable components to maintain consistency.

## Buttons

- `Button`
- `IconButton`
- `FollowButton`
- `LikeButton`
- `BookmarkButton`

## Forms

- `Input`
- `PasswordInput`
- `Textarea`
- `FormField`
- `FormError`

## Navigation

- `Navbar`
- `Sidebar`
- `MobileNavigation`
- `NavigationItem`

## Content

- `PostCard`
- `UserCard`
- `CommentCard`
- `NotificationItem`

## Feedback

- `Toast`
- `Modal`
- `DropdownMenu`
- `Tooltip`
- `Skeleton`
- `EmptyState`
- `ErrorState`
- `LoadingState`

---

# 13. Component Interaction States

Every interactive component must support appropriate states.

| State | Description |
|---|---|
| Default | Normal component appearance |
| Hover | Subtle visual feedback |
| Active | Currently selected or activated |
| Focus | Keyboard accessibility |
| Disabled | Interaction unavailable |
| Loading | Request in progress |
| Error | Operation failed |
| Success | Operation completed |

## Interaction Guidelines

- Use transitions between 150ms and 200ms.
- Avoid exaggerated animations.
- Provide immediate feedback for user interactions.
- Disable duplicate form submissions while processing.
- Show clear error messages.
- Use confirmation dialogs for destructive actions.
- Keep optimistic updates consistent with server responses.

---

# 14. Loading, Empty & Error States

All API-driven pages must handle the following states.

## Loading

- Use skeleton components.
- Preserve the page layout while loading.
- Avoid unnecessary loading spinners.

## Empty States

Examples:
- No posts available.
- No bookmarks yet.
- No comments yet.
- No replies yet.
- No notifications.
- No suggested users.

Use a simple icon, short message, and relevant action when available.

## Error States

- Display understandable error messages.
- Provide retry actions where appropriate.
- Avoid exposing technical API errors directly.
- Preserve user input when possible.

---

# 15. Responsive Design

## Breakpoints

| Device | Width |
|---|---|
| Mobile | Below 640px |
| Tablet | 640px–1023px |
| Desktop | 1024px–1279px |
| Large Desktop | 1280px+ |

## Responsive Rules

- No horizontal scrolling.
- Adapt navigation to screen size.
- Keep post content readable.
- Resize images proportionally.
- Maintain comfortable touch targets.
- Use flexible grids and containers.
- Avoid fixed widths on mobile layouts.

---

# 16. Accessibility

- Follow WCAG AA contrast recommendations.
- Use semantic HTML.
- Support keyboard navigation.
- Add accessible labels to icon-only buttons.
- Provide visible focus indicators.
- Include meaningful alt text.
- Ensure forms have associated labels.
- Do not rely on color alone to communicate status.

---

# 17. Design Tokens

Use CSS variables for consistent styling.

```css
:root {
  /* Brand */
  --primary: #032881;
  --primary-hover: #062F96;
  --primary-light: #EAF0FF;
  --accent: #4263EB;

  /* Background */
  --background: #F8FAFC;
  --surface: #FFFFFF;

  /* Typography */
  --text-primary: #172033;
  --text-secondary: #64748B;
  --text-muted: #94A3B8;

  /* Borders */
  --border: #E5EAF2;
  --border-focus: #032881;

  /* Semantic */
  --success: #16A36A;
  --danger: #E5484D;
  --warning: #E9A23B;
  --info: #2695D8;

  /* Radius */
  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 14px;
  --radius-xl: 18px;
  --radius-full: 9999px;

  /* Spacing */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-6: 24px;
  --space-8: 32px;
  --space-12: 48px;

  /* Shadows */
  --shadow-card: 0 1px 3px rgba(15, 23, 42, 0.04);

  /* Transitions */
  --transition-fast: 150ms ease;
  --transition-normal: 200ms ease;
}
```

---

# 18. Technical & API Design Constraints

The UI must integrate with the existing API endpoints.

## Rules

1. Do not invent API endpoints.
2. Do not introduce unsupported features.
3. Do not assume response properties that have not been provided.
4. Use the actual API response structure.
5. Handle loading and error states for API requests.
6. Keep frontend validation separate from backend validation.
7. Reuse components for repeated data structures.
8. Ensure protected pages respect authentication.
9. Use the supported HTTP methods and operations.
10. Keep the interface independent of undocumented backend behavior.

## API Modules

### Users & Auth
- Signup
- Signin
- Change Password
- Upload Profile Photo
- Get My Profile
- Get Bookmarks
- Get Follow Suggestions
- Get User Profile
- Follow / Unfollow User
- Get User Posts (Nested)

### Posts
- Get All Posts
- Get Home Feed
- Create Post
- Get Single Post
- Get Post Likes
- Update Post
- Delete Post
- Like / Unlike Post
- Bookmark / Unbookmark Post
- Share Post

### Comments & Replies
- Get Post Comments
- Create Comment
- Get Comment Replies
- Create Reply
- Update Comment
- Delete Comment
- Like / Unlike Comment

### Notifications
- Get Notifications
- Get Unread Count
- Mark Notification As Read
- Mark All As Read

---

# 19. Final Design Requirements

The final product should feel like a polished, modern social media application.

### Visual Requirements

- Flat minimalist design.
- Primary brand color `#032881`.
- White and neutral backgrounds.
- Consistent Inter typography.
- Subtle borders and minimal shadows.
- Clean post cards.
- Simple and intuitive navigation.
- Consistent component styling.

### Functional Requirements

- Implement only the existing API functionality.
- Every visible action must have a corresponding supported operation.
- Do not add fake functionality.
- Handle all loading, empty, and error states.
- Maintain responsive layouts.

### Features Explicitly Outside Scope

Do not introduce:
- Direct messaging or chat.
- Stories.
- Groups or communities.
- Live streaming.
- Video calling.
- Real-time WebSocket infrastructure.
- New backend modules.
- Unsupported social interactions.

---

# Final Goal

Build a clean, lightweight, and professional social media platform with a strong blue visual identity.

The experience should prioritize:

**Simplicity · Readability · Consistency · Usability · Performance**

The design must remain faithful to the available API capabilities and avoid unnecessary complexity.