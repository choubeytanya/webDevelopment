import "./style.css";

function SongList({ id, title, artist, image, url }) {
  return (
    <div className="songContainer">
      <div className="detailBox">
        <div className="songDetail">
          <p>{id}</p>
          <img src={image} alt="song-image" className="songImage" />
        </div>
        <div>
          <b className="songName">{title}</b>
          <p className="artistName">{artist}</p>
        </div>
      </div>
      <div>
        <a href={url} className="visitSong" target="_blank">
          <span className="material-symbols-outlined">arrow_outward</span>
        </a>
      </div>
    </div>
  );
}

export default SongList;
