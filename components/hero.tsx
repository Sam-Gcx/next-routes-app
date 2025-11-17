import Image, { StaticImageData } from 'next/image'
interface HeroProps {
    imgUrl: StaticImageData;
    altTxt: string;
    content: string;
}
function hero({ imgUrl, altTxt, content }: HeroProps) {
    return (
        <div className='h-screen relative'>
            <div className='absolute inset-0 -z-10'>
                <Image src={imgUrl} fill style={{ objectFit: 'cover' }} alt={altTxt} />
                <div className='absolute inset-0 bg-gradient-to-r from-gray-950'></div>
            </div>
            <div className='flex justify-center pt-48'>
                <h1 className='text-white text-6xl'>{content}</h1>
            </div>
        </div>
    )
}
export default hero