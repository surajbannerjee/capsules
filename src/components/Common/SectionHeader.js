import React from 'react';

const SectionHeader = ({
    badgeRef,
    titleRef,
    badgePrefix = "Discover",
    badgeText = "available Capsules®",
    titleLine1 = "Choose the one",
    titleLine2 = "you like best",
    description = "",
    descRef = null,
    className = ""
}) => {
    return (
        <div className={`section-header-wrapper ${className}`}>
            {/* Badge */}
            <div ref={badgeRef} className="md:mb-10 mb-5">
                <span className="text-white/40 text-[clamp(0.7rem,1vw,1.2rem)] font-medium tracking-widest uppercase border border-white/10 px-4 py-2 rounded-full">
                    <span className="text-white/80">{badgePrefix}</span> {badgeText}
                </span>
            </div>

            {/* Main Heading */}
            <div className='md:mb-20 mb-10'>
                <div ref={titleRef} className='text-white font-medium tracking-normal leading-[0.9] text-[clamp(3.5rem,11vw,14rem)]'>
                    <div className="overflow-hidden inline-block w-full">
                        <span className="inline-block translate-y-full">{titleLine1}</span>
                    </div>
                    {titleLine2 && (
                        <>
                            <br />
                            <div className="overflow-hidden inline-block w-full">
                                <span className="inline-block translate-y-full">{titleLine2}</span>
                            </div>
                        </>
                    )}
                </div>
            </div>

            {/* Description */}
            {description && (
                <div className="overflow-hidden max-w-2xl mt-8" ref={descRef}>
                    <p className="description-text text-[#a7a29a] text-lg md:text-xl font-light leading-relaxed">
                        {description}
                    </p>
                </div>
            )}
        </div>
    );
};

export default SectionHeader;
