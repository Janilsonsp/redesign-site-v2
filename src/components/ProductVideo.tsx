import type { ProductVideo as ProductVideoData } from "@/data/products";

interface ProductVideoProps {
  video: ProductVideoData;
  className?: string;
  onPlay?: () => void;
}

const ProductVideo = ({ video, className, onPlay }: ProductVideoProps) => {
  return (
    <div className={className}>
      <div className="overflow-hidden rounded-lg border border-white/15 bg-black shadow-lift">
        <video
          controls
          playsInline
          preload="metadata"
          poster={video.poster}
          width={video.width}
          height={video.height}
          className="aspect-video h-full w-full bg-black object-contain"
          aria-label={video.title}
          onPlay={onPlay}
        >
          <source src={video.src} type="video/mp4" />
          Seu navegador não suporta a reprodução deste vídeo.
        </video>
      </div>
      <p className="mt-3 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-white/45">
        Vídeo ilustrativo do produto
      </p>
    </div>
  );
};

export default ProductVideo;
