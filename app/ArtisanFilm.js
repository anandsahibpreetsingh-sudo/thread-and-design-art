import { ARTISAN_FILM } from "./catalog";

// Loads nothing but the still image until someone presses play.
export default function ArtisanFilm({ caption, film = ARTISAN_FILM }) {
  return (
    <figure className="film">
      <video controls playsInline preload="none" poster={film.poster} width={film.width || 640} height={film.height || 352} style={film.width ? { aspectRatio: `${film.width} / ${film.height}` } : undefined} aria-label={film.label}>
        <source src={film.src} type="video/mp4" />
      </video>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
