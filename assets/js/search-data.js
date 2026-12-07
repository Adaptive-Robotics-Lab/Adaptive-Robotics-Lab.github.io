// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "Publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-people",
          title: "People",
          description: "Members of the ARL.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/people/";
          },
        },{id: "nav-projects",
          title: "Projects",
          description: "Under construction.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-gallery",
          title: "Gallery",
          description: "Moments from the Adaptive Robotics Lab.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/gallery/";
          },
        },{id: "nav-teaching",
          title: "Teaching",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "news-our-lab-is-officially-launched-at-uic-with-two-phd-students-juneil-park-and-fuquan-wang",
          title: 'Our lab is officially launched at UIC, with two PhD students Juneil Park...',
          description: "",
          section: "News",},{id: "news-prof-yifan-zhu-gave-a-talk-at-the-utah-robotics-seminar",
          title: 'Prof. Yifan Zhu gave a talk at the Utah Robotics Seminar!',
          description: "",
          section: "News",},{id: "news-we-have-a-few-new-graduate-students-interns-starting-this-fall-welcome",
          title: 'We have a few new graduate students/interns starting this Fall, welcome!',
          description: "",
          section: "News",},{id: "news-our-lab-submitted-four-papers-to-robotics-science-and-systems-rss-2027-the-papers-cover-differentiable-simulation-contact-modeling-inverse-optimal-control-and-agentic-robotics-congratulations-to-all-the-students-who-contributed",
          title: 'Our lab submitted four papers to Robotics: Science and Systems (RSS) 2027. The...',
          description: "",
          section: "News",},{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
