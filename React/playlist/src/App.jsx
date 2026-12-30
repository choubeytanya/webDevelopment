import './App.css'
import SongList from './Components/SongList';

function App() {
  let data = [
    {
      id: "1",
      title: "Aaj din Chadheya",
      artist: "Rahat Fateh Ali Khan",
      image: "https://i.ytimg.com/vi/lhx8YSbrI6A/maxresdefault.jpg",
      url: "https://youtu.be/YSWMbwQuWAY?si=OUuUZ4XLH4g7duXR",
    },
    {
      id: "2",
      title: "Hai dil ye mera",
      artist: "Arijit Singh",
      image: "https://i.ytimg.com/vi/lV-V6_eKG3U/maxresdefault.jpg",
      url: "https://youtu.be/PTEIXgd3qcQ?si=XKidp4sYhhB-SGfr",
    },
    {
      id: "3",
      title: "Maine khud ko",
      artist: "Mustafa Zahid",
      image: "https://i.ytimg.com/vi/Gh0Ffh8iGwQ/maxresdefault.jpg",
      url: "https://youtu.be/1U2lbZrSsEY?si=MhlsfafeuSOjjgTP",
    },
    {
      id: "4",
      title: "Tajdar-e-haram",
      artist: "Atif Aslam",
      image: "https://i.ytimg.com/vi/a18py61_F_w/maxresdefault.jpg",
      url: "https://youtu.be/a18py61_F_w?si=q4Z_Xka3UpibvCIs",
    },
    {
      id: "5",
      title: "Kaafi hai na",
      artist: "Garvit-Priyansh",
      image:
        "https://bharatlyrics.com/wp-content/uploads/2026/07/Kaafi-Hai-Na.jpg",
      url: "https://youtu.be/joi0iB2NZXc?si=4VLjDSvfNanyF1Zc",
    },
    {
      id: "6",
      title: "Kaahe Mose",
      artist: "Garvit-Priyansh",
      image:
        "https://www.lyricsbogie.com/wp-content/uploads/2025/10/kaahe-mose-lyrics.jpg",
      url: "https://youtu.be/zx_3gmcskZo?si=VWW9Y3Rb4E0PjNhi",
    },
    {
      id: "7",
      title: "Ik tu hi tu hi",
      artist: "Pritam",
      image: "https://i.ytimg.com/vi/hH6jAQaZ2zc/maxresdefault.jpg",
      url: "https://youtu.be/hH6jAQaZ2zc?si=qog1BXRjPIxtmrSY",
    },
    {
      id: "8",
      title: "Arziyan",
      artist: "Javed Ali and Kailash Kher",
      image:"https://static.toiimg.com/thumb/msid-75937937,width-800,resizemode-4/75937937.jpg",
      url: "https://youtu.be/dXdD1_AGBZg?si=r5InF4AIDIg1NkpU",
    },
  ];

  return (
    <div className='myPlaylist'>
    <h1 className='header'>My Music Playlist</h1>
    {data.map((song)=>(
      <SongList id={song.id} title={song.title} artist={song.artist} image={song.image} url={song.url}/>
    ))}
    </div>
  )
}

export default App
