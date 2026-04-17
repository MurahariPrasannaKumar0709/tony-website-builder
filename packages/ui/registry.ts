import HeroCentered from './hero/HeroCentered';
import HeroSplit from './hero/HeroSplit';
import HeroMinimal from './hero/HeroMinimal';
import NavbarSimple from './navbar/NavbarSimple';

export const componentRegistry = {
  hero: {
    centered: HeroCentered,
    split: HeroSplit,
    minimal: HeroMinimal
  },
  navbar: {
    simple: NavbarSimple
  }
};
