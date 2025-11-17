import Hero from '@/components/hero';
import homeSrc from '../../public/home.jpg'

export default function Page() {
  return (
    <Hero imgUrl={homeSrc} altTxt='Home' content='Professional Cloud Hosting' />
  );
}
