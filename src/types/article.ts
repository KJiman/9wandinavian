export interface Sys {
  createdAt: string
  updatedAt: string
}

export interface Article {
  _id: string
  _sys: Sys
  title: string
  slug: string
  thumbnail: Thumbnail
  body: string
  markdown: string
  description: string
}

export interface ArticleProp {
  params: {
    slug: string
  }
}

interface Thumbnail {
  _id: string
  src: string
  fileName: string
  width: number
  height: number
}
