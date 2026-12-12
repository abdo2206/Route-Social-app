export interface NotificationsResponse {
  success: boolean
  message: string
  data: NotificationsData
  meta: NotificationsMeta
}

export interface NotificationsData {
  notifications: NotificationItem[]
}

export interface NotificationItem {
  _id: string
  recipient: NotificationRecipient
  actor: NotificationActor
  type: string
  entityType: string
  entityId: string
  isRead: boolean
  createdAt: string
  entity: NotificationEntity
}

export interface NotificationRecipient {
  _id: string
  name: string
  photo: string
}

export interface NotificationActor {
  _id: string
  name: string
  photo: string
}

export interface NotificationEntity {
  _id: string
  user: string
  commentsCount: number
  topComment?: NotificationTopComment
  sharesCount: number
  likesCount: number
  isShare: boolean
  id: string
  body?: string
  image?: string
}

export interface NotificationTopComment {
  _id: string
  content: string
  commentCreator: NotificationCommentCreator
  post: string
  parentComment: any
  likes: any[]
  createdAt: string
  image?: string
}

export interface NotificationCommentCreator {
  _id: string
  name: string
  username: string
  photo: string
}

export interface NotificationsMeta {
  feedMode: string
  pagination: NotificationsPagination
}

export interface NotificationsPagination {
  currentPage: number
  limit: number
  total: number
  numberOfPages: number
  nextPage: number
}


export interface UnreadNotificationCountResponse {
  success: boolean
  message: string
  data: UnreadNotificationCountData
}

export interface UnreadNotificationCountData {
  unreadCount: number
}
