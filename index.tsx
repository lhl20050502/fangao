import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";

// Types for our artwork data
interface Artwork {
  id: number;
  title: string;
  originalTitle: string;
  year: number;
  imageUrl: string;
  description: string;
}

// Data: Van Gogh Masterpieces
const artworks: Artwork[] = [
  {
    id: 1,
    title: "星月夜 (The Starry Night)",
    originalTitle: "De sterrennacht",
    year: 1889,
    imageUrl: "https://miaobi-lite.bj.bcebos.com/miaobi/5mao/b%27MF8xNzI4Mjk2NDgyLjMxMDY2MQ%3D%3D%27/0.png",
    description: "这是梵高最著名的作品之一，创作于他在圣雷米精神病院期间。画面描绘了充满动感的旋涡状星空，与宁静的村庄形成强烈对比，展现了他内心的激动与不安。"
  },
  {
    id: 2,
    title: "向日葵 (Sunflowers)",
    originalTitle: "Zonnebloemen",
    year: 1888,
    imageUrl: "https://img1.baidu.com/it/u=3378355183,1266027336&fm=253&fmt=auto&app=138&f=JPEG?w=500&h=608",
    description: "梵高在阿尔勒创作了这著名的花卉系列。他使用极其丰富的黄色调，不仅象征着阳光和生命力，也代表着友谊和感激之情。"
  },
  {
    id: 5,
    title: "鸢尾花 (Irises)",
    originalTitle: "Irises",
    year: 1889,
    imageUrl: "https://miaobi-lite.bj.bcebos.com/miaobi/5mao/b%27LV8xNzM0MTE1Mjg2LjUyNjQ4MzVfMTczNDExNTI4Ny4wMzc4MTcy%27/1.png",
    description: "梵高在圣雷米精神病院的花园中创作了这幅生机勃勃的作品。画面受日本浮世绘影响，线条勾勒清晰，色彩对比强烈，展现了他在痛苦中对大自然生命力的赞美。"
  },
  {
    id: 3,
    title: "阿尔勒的卧室 (The Bedroom)",
    originalTitle: "Slaapkamer te Arles",
    year: 1888,
    imageUrl: "https://img2.baidu.com/it/u=2750323633,2148232602&fm=253&fmt=auto&app=138&f=JPEG?w=500&h=401",
    description: "这幅画描绘了梵高在“黄房子”里的住所。虽然透视显得有些奇特，但他试图通过简朴的陈设和色彩的搭配来表达一种绝对的宁静与休息。"
  },
  {
    id: 4,
    title: "自画像 (Self-Portrait)",
    originalTitle: "Zelfportret",
    year: 1889,
    imageUrl: "https://gips3.baidu.com/it/u=3810812305,3662959104&fm=3074&app=3074&f=JPEG",
    description: "梵高一生画了数十幅自画像。这幅作品背景中旋涡状的笔触与他衣服上的纹理融为一体，强烈的眼神透露出画家坚定而不屈的灵魂。"
  },
  {
    id: 6,
    title: "盛开的杏花 (Almond Blossoms)",
    originalTitle: "Amandelbloesem",
    year: 1890,
    imageUrl: "https://miaobi-lite.bj.bcebos.com/miaobi/5mao/b%27LV8xNzM2MTE1OTY1Ljc1MjE2ODdfMTczNjExNTk2OC41MDYyMjE4XzE3MzYxMTU5NzEuMzY0MjE0%27/2.png",
    description: "这幅画是梵高为庆祝侄子出生而创作的礼物。受日本浮世绘影响，画面构图大胆，色彩清新，象征着新生命的觉醒和希望。"
  },
];

// Styles object
const styles = {
  header: {
    textAlign: 'center' as const,
    padding: '4rem 1rem',
    background: 'linear-gradient(to bottom, #0b1026, #111a3b)',
    borderBottom: '1px solid #2c3e50',
  },
  title: {
    fontSize: '3.5rem',
    color: '#f5d04c',
    marginBottom: '0.5rem',
    letterSpacing: '2px',
    textShadow: '0 2px 4px rgba(0,0,0,0.5)',
  },
  subtitle: {
    fontSize: '1.2rem',
    color: '#bdc3c7',
    fontStyle: 'italic',
  },
  galleryContainer: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '3rem 1rem',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
    gap: '2.5rem',
  },
  card: {
    backgroundColor: '#16203c',
    borderRadius: '8px',
    overflow: 'hidden',
    boxShadow: '0 10px 20px rgba(0,0,0,0.3)',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    display: 'flex',
    flexDirection: 'column' as const,
  },
  imageContainer: {
    width: '100%',
    height: 'auto',
    overflow: 'hidden',
    borderBottom: '4px solid #f5d04c',
    cursor: 'zoom-in', // Indicate clickability
    position: 'relative' as const,
  },
  image: {
    width: '100%',
    height: 'auto',
    display: 'block',
    transition: 'transform 0.5s ease',
  },
  info: {
    padding: '1.5rem',
    flex: 1,
    display: 'flex',
    flexDirection: 'column' as const,
  },
  artTitle: {
    fontSize: '1.4rem',
    color: '#f5d04c',
    marginBottom: '0.2rem',
  },
  artMeta: {
    fontSize: '0.9rem',
    color: '#8daac4',
    marginBottom: '1rem',
    fontStyle: 'italic',
    fontFamily: "'Playfair Display', serif",
  },
  artDesc: {
    fontSize: '1rem',
    color: '#ecf0f1',
    lineHeight: '1.6',
    flex: 1,
  },
  footer: {
    textAlign: 'center' as const,
    padding: '2rem',
    marginTop: '3rem',
    color: '#f5d04c',
    fontSize: '0.9rem',
    borderTop: '1px solid #1c2b4d',
    fontFamily: '"Playfair Display", serif',
  },
  // Modal Styles
  modalOverlay: {
    position: 'fixed' as const,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    zIndex: 1000,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '2rem',
    cursor: 'zoom-out',
    animation: 'fadeIn 0.3s ease-out',
  },
  modalContent: {
    position: 'relative' as const,
    maxWidth: '100%',
    maxHeight: '100%',
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
    cursor: 'default',
  },
  modalImage: {
    maxWidth: '100%',
    maxHeight: '85vh',
    objectFit: 'contain' as const,
    border: '2px solid #f5d04c',
    borderRadius: '4px',
    boxShadow: '0 0 50px rgba(0,0,0,0.5)',
  },
  modalCaption: {
    marginTop: '1rem',
    color: '#f5d04c',
    fontFamily: "'Playfair Display', serif",
    fontSize: '1.5rem',
    textAlign: 'center' as const,
    textShadow: '0 2px 4px rgba(0,0,0,0.8)',
  },
  closeButton: {
    position: 'absolute' as const,
    top: '-50px',
    right: '0',
    background: 'transparent',
    border: 'none',
    color: '#fff',
    fontSize: '2rem',
    cursor: 'pointer',
    padding: '0.5rem',
    lineHeight: 1,
  }
};

const ArtworkCard: React.FC<{ artwork: Artwork; onClick: (art: Artwork) => void }> = ({ artwork, onClick }) => {
  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <article 
      style={{
        ...styles.card,
        transform: isHovered ? 'translateY(-8px)' : 'none',
        boxShadow: isHovered ? '0 15px 30px rgba(0,0,0,0.4)' : styles.card.boxShadow
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div 
        style={styles.imageContainer} 
        onClick={() => onClick(artwork)}
        title="点击放大查看 (Click to enlarge)"
      >
        <img 
          src={artwork.imageUrl} 
          alt={artwork.title} 
          style={{
            ...styles.image,
            transform: isHovered ? 'scale(1.05)' : 'scale(1)'
          }}
          loading="lazy"
        />
      </div>
      <div style={styles.info}>
        <h2 style={styles.artTitle}>{artwork.title}</h2>
        <div style={styles.artMeta}>
          {artwork.year} • {artwork.originalTitle}
        </div>
        <p style={styles.artDesc}>{artwork.description}</p>
      </div>
    </article>
  );
};

const ImageModal: React.FC<{ artwork: Artwork; onClose: () => void }> = ({ artwork, onClose }) => {
  // Prevent scrolling when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  return (
    <div style={styles.modalOverlay} onClick={onClose}>
      <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <button style={styles.closeButton} onClick={onClose} aria-label="Close">
          &times;
        </button>
        <img 
          src={artwork.imageUrl} 
          alt={artwork.title} 
          style={styles.modalImage}
        />
        <div style={styles.modalCaption}>
          {artwork.title} ({artwork.year})
        </div>
      </div>
    </div>
  );
};

const App = () => {
  const [selectedArtwork, setSelectedArtwork] = useState<Artwork | null>(null);

  return (
    <div>
      <header style={styles.header}>
        <h1 style={styles.title}>Van Gogh Gallery</h1>
        <p style={styles.subtitle}>探索文森特·梵高的艺术世界</p>
      </header>
      
      <main style={styles.galleryContainer}>
        <div style={styles.grid}>
          {artworks.map((art) => (
            <ArtworkCard 
              key={art.id} 
              artwork={art} 
              onClick={setSelectedArtwork} 
            />
          ))}
        </div>
      </main>

      <footer style={styles.footer}>
        <p>计科24-3李昊霖</p>
        <p>Created for Art Lovers • 纪念文森特·梵高 (1853-1890)</p>
      </footer>

      {selectedArtwork && (
        <ImageModal 
          artwork={selectedArtwork} 
          onClose={() => setSelectedArtwork(null)} 
        />
      )}
    </div>
  );
};

const root = createRoot(document.getElementById("root")!);
root.render(<App />);