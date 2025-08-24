import Left from "../../../components/Banner/Main/Left";
import RightPartBanner from "../../../components/Banner/Main/Right";

export default function Part2() {
    return (
        <section className="relative">
            <div className="container">
                <div className={`grid pb-[50px] items-center pt-[60px] sm:pt-[40px] xl:pt-[60px] xl:pb-[300px] flex-row grid-cols-1 justify-center gap-[80px] xl:justify-start xll:gap-[0] sm:grid-cols-2 xl:grid-cols-[453px] `}>
                    {/*Description*/}
                    <div className={`w-full order-1 text-center sm:text-left sm:order-2`}>
                        <RightPartBanner
                            pr="lg:pr-[20px]"
                            colorH1="text-primary"
                            h1={false}
                            colorspan="text-dark"
                            btnTrue={false}
                            description="Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit." />
                    </div>
                    {/*Image Section */}
                    <Left leftRight='right-0' mainImage="/About/2.jpg" bg="bg-lightGray" littleImage={false} className="z-[-1] bg-light" />

                </div></div>

        </section >
    );
}
