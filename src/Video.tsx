import { video } from "./contenu";

// Vidéo de l'accueil, lue par YouTube en mode confidentialité renforcée (youtube-nocookie.com) :
// pas de cookie avant la lecture.
export function Video() {
  return (
    <figure className="video">
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${video.id}`}
        title={video.titre}
        allow="encrypted-media; picture-in-picture; fullscreen"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    </figure>
  );
}
