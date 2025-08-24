import React from 'react';
import RightPartBanner from '../../../components/Banner/Main/Right';

const Part3: React.FC = () => {
    return (
        <section className="relative">
            <div className="container">
                <div className={`grid pb-[100px]
                    
                     items-start pt-[60px] sm:pt-[40px] xl:pt-[60px] xl:pb-[300px] flex-row grid-cols-1 justify-center gap-[20px] xl:justify-between text-center lg:text-left lg:gap-[80px] sm:grid-cols-2 xl:grid-cols-[460px_522px] `}>

                    {/*Image Section */}
                    <h1 className={`font-Tinos block sm:hidden text-[35px] lg:text-[80px] text-primary font-bold leading-[100%] lg:leading-[110%]`}>Owner <span className="text-dark">&</span><br />
                        <span className={`text-dark`}> Executive Chef</span>
                    </h1>                    <div >
                        <div className='d-flexCenter'>
                            <img src="/About/3.jpg" alt="Part 3 Image" className="w-[148px] h-[222px] rounded-[22.52px] sm:rounded-none sm:w-full sm:h-auto" />
                        </div>
                    </div>
                    {/*Description*/}
                    <div className={`w-full`}>
                        <RightPartBanner
                            pr="lg:pr-[20px] pr-[30px]"
                            colorH1="text-primary text-[30px] hidden sm:block"
                            title='Owner'
                            span=' Executive Chef'
                            colorspan="text-dark"
                            btnTrue={false}
                            pTrue={false}
                            quote={true}
                            description="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua." />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Part3;