import StaggeredMenu from '../StaggeredMenu/StaggeredMenu';
import brandLogo from '../../assets/logo/Brand-logo.png';

const MENU_ITEMS = [
  { label: 'Home', ariaLabel: 'Go to home section', link: '#home' },
  { label: 'About', ariaLabel: 'Learn about Sambavin Rooms', link: '#about' },
  { label: 'Bookings', ariaLabel: 'Explore our stays and bookings', link: '#work' },
  { label: 'Contact', ariaLabel: 'Get in touch', link: '#contact' },
];

const SOCIAL_ITEMS = [
  { label: 'Instagram', link: 'https://instagram.com' },
  { label: 'YouTube', link: 'https://youtube.com' },
  { label: 'LinkedIn', link: 'https://linkedin.com' },
];

/**
 * Top navigation bar powered by StaggeredMenu in a black & yellow theme.
 */
const Navbar = () => {
  return (
    <StaggeredMenu
      position="right"
      isFixed={true}
      items={MENU_ITEMS}
      socialItems={SOCIAL_ITEMS}
      displaySocials={true}
      displayItemNumbering={false}
      menuButtonColor="#FAFAFA"
      openMenuButtonColor="#FAFAFA"
      changeMenuColorOnOpen={true}
      colors={['#FAFAFA', '#FACC15']}
      logoUrl={brandLogo}
      accentColor="#FACC15"
    />
  );
};

export default Navbar;
