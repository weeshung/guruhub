import Link from "next/link";

export default function Page() {
  return (
        <div className="flex justify-center bg-background">
          <div className="w-full max-w-xl flex flex-col items-center">            
            <div className="bg-contain bg-center bg-[url('https://cdn.dribbble.com/users/285475/screenshots/2083086/dribbble_1.gif')] w-[1200px] h-[500px] md:h-[700px] mt-[150px] md:mt-0">
                <div className="font-light text-7xl md:text-9xl text-foreground text-center mt-[70px] md:mt-[80px] font-serif">404</div>
                <div className="text-center mt-[250px] md:mt-[350px] text-4xl md:text-6xl text-foreground">Look like you&apos;re lost</div>
                <div className="text-center mt-[20px] text-lg md:text-2xl text-muted-foreground">the page you are looking for not available!</div>
            </div>
            <Link
                href="/" 
                className="w-[150px] md:w-[200px] h-[40px] md:h-[50px] text-lg md:text-2xl bg-primary text-primary-foreground hover:brightness-[0.9] flex justify-center items-center rounded-lg"
                           
            >
                Got to Home
            </Link>            
          </div>
        </div>
     )
}
