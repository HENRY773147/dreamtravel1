
export const MenuItems = [
  {
    title: "Home",
    url: "/",
    Cname: "nav-links",
    icon: "fa-solid fa-house-user",
  },
  {
    title: "About",
    url: "/about",
    Cname: "nav-links",
    icon: "fa-solid fa-circle-info",
  },
  {
    title: "Service",
    url: "/service",
    Cname: "nav-links",
    icon: "fa-solid fa-briefcase",
    submenu: [
      {
        title: "Rent Vehicle",
        url: "/Vehicle/Vehicle",
        icon: "fa-solid fa-car",
      },
      {
        title: "Book Hotel",
        url: "/hotels",
        icon: "fa-solid fa-hotel",
      },
      {
        title: "Child Tracking",
        url: "/components/tracking",
        icon: "fa-solid fa-child", 
      },
      {
        title: "Book Guider",
        url: "/guides",
        icon: "fa-solid fa-person-chalkboard",
      },
    ],
  },
  {
    title: "Contact",
    url: "/contact",
    Cname: "nav-links",
    icon: "fa-solid fa-address-book",
  },
  {
    title: "Sign Up",
    url: "/",
    Cname: "nav-links-mobile",
  },
];
