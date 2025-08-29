import Link from "next/link";

export default function NotFound() {
    return (
        <div className="flex justify-center bg-background">
          <div className="w-full max-w-xl flex flex-col items-center">            
            <div className="bg-contain bg-center bg-[url('https://cdn.dribbble.com/users/285475/screenshots/2083086/dribbble_1.gif')] w-[1200px] h-[700px] md:h-[900px] mt-[150px] md:mt-0">
                <div className="font-thin text-8xl md:text-9xl text-foreground text-center mt-[80px] md:mt-[100px] font-serif">404</div>
                <div className="text-center mt-[380px] md:mt-[500px] text-5xl md:text-6xl text-foreground">Look like you&apos;re lost</div>
                <div className="text-center mt-[20px] text-xl md:text-2xl text-muted-foreground">the page you are looking for not available!</div>
            </div>
            <Link
                href="/" 
                className="w-[200px] h-[50px] text-2xl bg-primary text-primary-foreground hover:brightness-[0.9] flex justify-center items-center rounded-lg"
                           
            >
                Got to Home
            </Link>            
          </div>
        </div>
    );
}
