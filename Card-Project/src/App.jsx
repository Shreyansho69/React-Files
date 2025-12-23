import React from 'react'
import Card from './Components/Card'

const users = [
  {
    fullName: "Tony Stark",
    caption:
      "I don’t need sleep — I need better ideas, more coffee, and maybe a new suit upgrade.",
    profile:
      "https://raw.githubusercontent.com/akabab/superhero-api/master/api/images/lg/346-iron-man.jpg",
    coverImage:
      "https://raw.githubusercontent.com/akabab/superhero-api/master/api/images/lg/346-iron-man.jpg",
    likesCount: 120340,
    postCount: 342,
    viewsCount: 982341,
    followed: true
  },
  {
    fullName: "Natasha Romanoff",
    caption:
      "Smile less, observe more. If I’m quiet, you should probably worry.",
    profile:
      "https://raw.githubusercontent.com/akabab/superhero-api/master/api/images/lg/107-black-widow.jpg",
    coverImage:
      "https://raw.githubusercontent.com/akabab/superhero-api/master/api/images/lg/107-black-widow.jpg",
    likesCount: 112980,
    postCount: 260,
    viewsCount: 910234,
    followed: true
  },
  {
    fullName: "Peter Parker",
    caption:
      "Saving the city between homework, rent stress, and forgetting where I left my mask.",
    profile:
      "https://raw.githubusercontent.com/akabab/superhero-api/master/api/images/lg/620-spider-man.jpg",
    coverImage:
      "https://raw.githubusercontent.com/akabab/superhero-api/master/api/images/lg/620-spider-man.jpg",
    likesCount: 210430,
    postCount: 520,
    viewsCount: 1602340,
    followed: true
  }
];











const App = () => {
  return (
    <div className='h-screen w-screen bg-zinc-800 text-white p-5 flex flex-nowrap gap-6 '>

    {users.map(function(elem){

      return <Card

      Name={elem.fullName} 
      profile={elem.profile}
      cover={elem.coverImage}
      title={elem.caption}
      Likes={elem.likesCount}
      post={elem.postCount}
      view={elem.viewsCount}
      
      
      
      />



    })}




    </div>
  )
}

export default App

