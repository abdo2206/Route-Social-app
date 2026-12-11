export interface UsersProfiles {
  isFollowing: boolean
  user: User
}

export interface User {
  _id: string
  name: string
  username: string
  email: string
  dateOfBirth: string
  gender: string
  photo: string
  cover: string
  followers: Follow[]
  following: Follow[]
  createdAt: string
  passwordChangedAt: string
  followersCount: number
  followingCount: number
  bookmarksCount: number
  id: string
}

export interface Follow {
  _id: string
  name: string
  photo: string
  followersCount: number
  followingCount: number
  bookmarksCount: number
  id: string
}
