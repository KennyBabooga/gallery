import Link from "next/link";

export default async function HomePage() {
  //If you made an upload thing, replace these with your URLS
  const mockUrls = [
    "https://2zt2crxh8e.ufs.sh/f/jSHvREkzR0uOVLePEMzTlaQVUzAncfFbqmyRKOJt6GHv8E1P",
    "https://2zt2crxh8e.ufs.sh/f/jSHvREkzR0uOj0icarkzR0uOqLmJs2cBtaN8EveU3pSjC6lh",
    "https://2zt2crxh8e.ufs.sh/f/jSHvREkzR0uOBX9dHeIYqYRoVDWUpwayQMrLvTE8gtm5XS4K",
  ];
  const mockImages = mockUrls.map((url, index)=>({
    id:index+1,
    url,
  }));

  const posts = await db.query.posts.findMany();
  console 

  return (
     <main className="">
     <div className = "flex flex-wrap gap-4">  
       {
        [...mockImages, ...mockImages, ...mockImages].map((image)=>(
          <div key={image.id} className="w-48">
            <img src={image.url} alt="" />
          </div>
        ))
      }
     </div>
    </main>
  )
}