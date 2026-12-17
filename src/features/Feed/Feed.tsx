import { useEffect, useState } from "react"
import { getFeed } from "./apis/feed.api"
import type { PostInterface } from "../interfaces/feed.interface"
import FeedItem from "./FeedItem"
import Loading from "../../Componenets/Loading"
import CreatePost from "../posts/CreatePost"
import { useQuery } from "@tanstack/react-query"


export default function Feed() {

  const token = localStorage.getItem('userToken')
  if (!token)
    throw new Error('login forst')


  const { data, isLoading } = useQuery({
    queryFn: getFeed, queryKey: ['feed'],
    enabled: !!token
  })


  if (isLoading)
    return <Loading></Loading>

  return (
    <div>
      <CreatePost />
      {data?.data?.posts.map((post: PostInterface) => <FeedItem key={post._id} feed={post}></FeedItem>)}
    </div>
  )
}
