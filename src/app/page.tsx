import Link from "next/link";

export default function HomePage() {
const mockUrls = [
  "https://88ly40ztei.ufs.sh/f/dB3ewDzqXlgTjPSVB5C99i7PhTqyjSX3QN8tKwv1kr2fJbUB",
  "https://88ly40ztei.ufs.sh/f/dB3ewDzqXlgTsYWHKB8Nv2myjifSbJw0CuQYRr9I5otLHZAW",
  "https://88ly40ztei.ufs.sh/f/dB3ewDzqXlgTUAt8V314h8fFHpYS3vylw0TB6QRmWqab2P1G"
];
const mockImages = mockUrls.map((url, index) =>({
  id: index+1,
  url,
}));

  return (
    <main className="">
      <div className = "flex flex-wrap gap-4">
        {
          [...mockImages, ...mockImages, ...mockImages].map((image)=>(
            <div key={image.id} className = "w-48">
              <img src={image.url}/>
            </div>
          ))
        }
      </div>
    </main>
  );
}