import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMagnifyingGlass,
  faHeart,
  faCartShopping,
  faChevronRight,
  faChevronLeft,
  faPlus,
  faMinus,
  faTrash,
  faStar,
  faUser, 
} from "@fortawesome/free-solid-svg-icons";
import {
  faFacebookF,
  faInstagram,
  faTwitter,
  faLinkedinIn,
} from "@fortawesome/free-brands-svg-icons";

const icons = {
  search: faMagnifyingGlass,
  heart: faHeart,
  cart: faCartShopping,
  user: faUser, 

  next: faChevronRight,
  prev: faChevronLeft,
  plus: faPlus,
  minus: faMinus,
  trash: faTrash,
  star: faStar,

  facebook: faFacebookF,
  instagram: faInstagram,
  twitter: faTwitter,
  linkedin: faLinkedinIn,
};

type IconName = keyof typeof icons;

export default function Icon({
  name,
  size = "1x",
}: {
  name: IconName;
  size?: any;
}) {
  return <FontAwesomeIcon icon={icons[name]} size={size} />;
}
