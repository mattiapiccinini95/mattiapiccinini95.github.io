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
        },{id: "nav-cv",
          title: "CV",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-courses",
          title: "Courses",
          description: "Here is a list of academic courses I have taught or assisted.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/courses/";
          },
        },{id: "nav-students",
          title: "Students",
          description: "The students and researchers I have supervised.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/people/";
          },
        },{id: "post-a-post-with-plotly-js",
        
          title: "a post with plotly.js",
        
        description: "this is what included plotly.js code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/plotly/";
          
        },
      },{id: "post-a-post-with-image-galleries",
        
          title: "a post with image galleries",
        
        description: "this is what included image galleries could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/photo-gallery/";
          
        },
      },{id: "post-google-gemini-updates-flash-1-5-gemma-2-and-project-astra",
        
          title: 'Google Gemini updates: Flash 1.5, Gemma 2 and Project Astra <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "We’re sharing updates across our Gemini family of models and a glimpse of Project Astra, our vision for the future of AI assistants.",
        section: "Posts",
        handler: () => {
          
            window.open("https://blog.google/technology/ai/google-gemini-update-flash-ai-assistant-io-2024/", "_blank");
          
        },
      },{id: "post-a-post-with-tabs",
        
          title: "a post with tabs",
        
        description: "this is what included tabs in a post could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/tabs/";
          
        },
      },{id: "post-a-post-with-typograms",
        
          title: "a post with typograms",
        
        description: "this is what included typograms code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/typograms/";
          
        },
      },{id: "post-a-post-that-can-be-cited",
        
          title: "a post that can be cited",
        
        description: "this is what a post that can be cited looks like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/post-citation/";
          
        },
      },{id: "post-a-post-with-pseudo-code",
        
          title: "a post with pseudo code",
        
        description: "this is what included pseudo code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/pseudocode/";
          
        },
      },{id: "post-a-post-with-code-diff",
        
          title: "a post with code diff",
        
        description: "this is how you can display code diffs",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/code-diff/";
          
        },
      },{id: "post-a-post-with-advanced-image-components",
        
          title: "a post with advanced image components",
        
        description: "this is what advanced image components could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/advanced-images/";
          
        },
      },{id: "post-a-post-with-vega-lite",
        
          title: "a post with vega lite",
        
        description: "this is what included vega lite code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/vega-lite/";
          
        },
      },{id: "post-a-post-with-geojson",
        
          title: "a post with geojson",
        
        description: "this is what included geojson code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/geojson-map/";
          
        },
      },{id: "post-a-post-with-echarts",
        
          title: "a post with echarts",
        
        description: "this is what included echarts code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/echarts/";
          
        },
      },{id: "post-a-post-with-chart-js",
        
          title: "a post with chart.js",
        
        description: "this is what included chart.js code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/chartjs/";
          
        },
      },{id: "post-a-post-with-tikzjax",
        
          title: "a post with TikZJax",
        
        description: "this is what included TikZ code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/tikzjax/";
          
        },
      },{id: "post-a-post-with-bibliography",
        
          title: "a post with bibliography",
        
        description: "an example of a blog post with bibliography",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/post-bibliography/";
          
        },
      },{id: "post-a-post-with-jupyter-notebook",
        
          title: "a post with jupyter notebook",
        
        description: "an example of a blog post with jupyter notebook",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/jupyter-notebook/";
          
        },
      },{id: "post-a-post-with-custom-blockquotes",
        
          title: "a post with custom blockquotes",
        
        description: "an example of a blog post with custom blockquotes",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/custom-blockquotes/";
          
        },
      },{id: "post-a-post-with-table-of-contents-on-a-sidebar",
        
          title: "a post with table of contents on a sidebar",
        
        description: "an example of a blog post with table of contents on a sidebar",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/sidebar-table-of-contents/";
          
        },
      },{id: "post-a-post-with-audios",
        
          title: "a post with audios",
        
        description: "this is what included audios could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/audios/";
          
        },
      },{id: "post-a-post-with-videos",
        
          title: "a post with videos",
        
        description: "this is what included videos could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/videos/";
          
        },
      },{id: "post-displaying-beautiful-tables-with-bootstrap-tables",
        
          title: "displaying beautiful tables with Bootstrap Tables",
        
        description: "an example of how to use Bootstrap Tables",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/tables/";
          
        },
      },{id: "post-a-post-with-table-of-contents",
        
          title: "a post with table of contents",
        
        description: "an example of a blog post with table of contents",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/table-of-contents/";
          
        },
      },{id: "post-a-post-with-giscus-comments",
        
          title: "a post with giscus comments",
        
        description: "an example of a blog post with giscus comments",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2022/giscus-comments/";
          
        },
      },{id: "post-displaying-external-posts-on-your-al-folio-blog",
        
          title: 'Displaying External Posts on Your al-folio Blog <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.open("https://medium.com/@al-folio/displaying-external-posts-on-your-al-folio-blog-b60a1d241a0a?source=rss-17feae71c3c4------2", "_blank");
          
        },
      },{id: "post-a-post-with-redirect",
        
          title: "a post with redirect",
        
        description: "you can also redirect to assets like pdf",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/assets/pdf/example_pdf.pdf";
          
        },
      },{id: "post-a-post-with-diagrams",
        
          title: "a post with diagrams",
        
        description: "an example of a blog post with diagrams",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/diagrams/";
          
        },
      },{id: "post-a-distill-style-blog-post",
        
          title: "a distill-style blog post",
        
        description: "an example of a distill-style blog post and main elements",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/distill/";
          
        },
      },{id: "post-a-post-with-twitter",
        
          title: "a post with twitter",
        
        description: "an example of a blog post with twitter",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2020/twitter/";
          
        },
      },{id: "post-a-post-with-disqus-comments",
        
          title: "a post with disqus comments",
        
        description: "an example of a blog post with disqus comments",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/disqus-comments/";
          
        },
      },{id: "post-a-post-with-math",
        
          title: "a post with math",
        
        description: "an example of a blog post with some math",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/math/";
          
        },
      },{id: "post-a-post-with-code",
        
          title: "a post with code",
        
        description: "an example of a blog post with some code",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/code/";
          
        },
      },{id: "post-a-post-with-images",
        
          title: "a post with images",
        
        description: "this is what included images could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/images/";
          
        },
      },{id: "post-a-post-with-formatting-and-links",
        
          title: "a post with formatting and links",
        
        description: "march &amp; april, looking forward to summer",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/formatting-and-links/";
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-trophy-i-obtained-the-best-ph-d-thesis-award-by-the-journal-mdpi-vehicles-blue-car",
          title: ':trophy: I obtained the Best Ph.D. Thesis Award by the journal MDPI Vehicles!...',
          description: "",
          section: "News",},{id: "news-microphone-i-gave-an-invited-talk-at-an-online-workshop-organized-by-ekumen-watch-it-here-robot",
          title: ':microphone: I gave an invited talk at an online workshop organized by Ekumen!...',
          description: "",
          section: "News",},{id: "news-trophy-i-obtained-the-best-workshop-paper-award-at-the-2025-ieee-iros-conference-hangzhou-china-workshop-on-planning-perception-and-navigation-for-intelligent-vehicles-robot-red-car",
          title: ':trophy: I obtained the Best Workshop Paper Award at the 2025 IEEE IROS...',
          description: "",
          section: "News",},{id: "news-trophy-my-phd-thesis-obtained-the-ieee-itss-best-dissertation-award-which-was-awarded-at-the-2025-ieee-intelligent-transportation-systems-conference-itsc",
          title: ':trophy: My PhD thesis obtained the IEEE ITSS Best Dissertation Award, which was...',
          description: "",
          section: "News",},{id: "news-netherlands-i-visited-the-movement-research-group-at-the-eindhoven-university-of-technology-tu-e-the-netherlands-to-collaborate-on-autonomous-driving-research-car-rocket",
          title: ':netherlands: I visited the MOVEMENT Research Group at the Eindhoven University of Technology...',
          description: "",
          section: "News",},{id: "news-trophy-i-was-awarded-the-humboldt-post-doctoral-fellowship-at-the-autonomous-vehicle-systems-lab-technical-university-of-munich-germany-de",
          title: ':trophy: I was awarded the Humboldt Post-doctoral Fellowship at the Autonomous Vehicle Systems...',
          description: "",
          section: "News",},{id: "news-book-1-paper-accepted-at-ieee-ra-l-on-learning-based-differentiable-nonlinear-mpc-read-it-here-robot-️",
          title: ':book: 1 Paper accepted at IEEE RA-L on learning-based differentiable nonlinear MPC: read...',
          description: "",
          section: "News",},{id: "news-i-gave-a-talk-at-the-altair-research-group-at-the-university-of-verona-italy-thanks-prof-riccardo-muradore-and-prof-alessandro-farinelli-for-the-invitation-robot-microphone",
          title: '🇮🇹 I gave a talk at the Altair Research Group at the University...',
          description: "",
          section: "News",},{id: "news-i-received-the-seal-of-excellence-from-the-marie-skłodowska-curie-post-doctoral-action",
          title: '🔬 I received the Seal Of Excellence from the Marie Skłodowska-Curie Post-doctoral Action!...',
          description: "",
          section: "News",},{id: "news-️-i-am-coordinating-an-invited-session-on-automated-vehicles-at-the-limits-lessons-and-opportunities-from-the-racetrack-for-ieee-itsc",
          title: '🏎️ I am coordinating an Invited Session on Automated Vehicles at the Limits:...',
          description: "",
          section: "News",},{id: "news-robot-i-am-serving-as-associate-editor-for-ieee-itsc-and-ieee-iros-robot",
          title: ':robot: I am serving as Associate Editor for IEEE ITSC and IEEE IROS!...',
          description: "",
          section: "News",},{id: "news-microphone-1-paper-presented-at-the-international-academic-conference-on-education-about-robotics-academic-education-read-the-abstract-here-robot",
          title: ':microphone: 1 Paper presented at the International Academic Conference on Education, about Robotics...',
          description: "",
          section: "News",},{id: "news-robot-de-i-was-at-the-german-robotics-conference-to-present-3-papers-on-minimum-time-velocity-planning-and-locomotion-in-robotics-read-them-here-microphone-book",
          title: ':robot: :de: I was at the German Robotics Conference to present 3 papers...',
          description: "",
          section: "News",},{id: "news-book-2-papers-accepted-by-the-ieee-open-journal-of-intelligent-transportation-systems-read-them-here-paper-1-and-paper-2-robot-️",
          title: ':book: 2 Papers accepted by the IEEE Open Journal of Intelligent Transportation Systems!...',
          description: "",
          section: "News",},{id: "news-book-1-paper-accepted-by-the-vehicle-system-dynamics-journal-read-it-here",
          title: ':book: 1 Paper accepted by the Vehicle System Dynamics Journal! Read it here....',
          description: "",
          section: "News",},{id: "news-microphone-1-workshop-accepted-at-the-ieee-itsc-2026-conference-on-autonomous-and-electrified-racing-️",
          title: ':microphone: 1 Workshop accepted at the IEEE ITSC 2026 conference, on autonomous and...',
          description: "",
          section: "News",},{id: "news-book-7-papers-accepted-at-the-ieee-itsc-2026-conference-it",
          title: ':book: 7 Papers accepted at the IEEE ITSC 2026 conference! :it:',
          description: "",
          section: "News",},{id: "news-microphone-1-workshop-accepted-at-ieee-iros-2026-on-ai-meets-control-for-robot-planning-robot-us",
          title: ':microphone: 1 Workshop accepted at IEEE IROS 2026, on AI meets control for...',
          description: "",
          section: "News",},{id: "news-book-1-paper-accepted-by-the-ieee-ra-l-journal-read-it-here",
          title: ':book: 1 Paper accepted by the IEEE RA-L Journal! Read it here.',
          description: "",
          section: "News",},{id: "news-book-2-papers-accepted-at-eccv-2026-read-them-here-and-here",
          title: ':book: 2 Papers accepted at ECCV 2026! Read them here and here. 🇸🇪...',
          description: "",
          section: "News",},{id: "news-book-1-paper-accepted-at-ieee-iros-2026-read-it-here-robot-us",
          title: ':book: 1 Paper accepted at IEEE IROS 2026! Read it here. :robot: :us:...',
          description: "",
          section: "News",},{id: "news-1-i-held-a-5-day-phd-course-on-physics-informed-machine-learning-in-robotics-and-physical-systems-video-lectures-and-slides-are-open-source",
          title: '🎓📚 1 I held a 5-day PhD course on Physics-Informed Machine Learning in...',
          description: "",
          section: "News",},{id: "news-book-1-workshop-paper-presented-at-rss-2026-read-it-here",
          title: ':book: 1 Workshop paper presented at RSS 2026! Read it here. 🇦🇺',
          description: "",
          section: "News",},{id: "news-book-1-paper-published-on-ieee-access-on-robotics-education-in-germany-read-it-here-robot-de",
          title: ':book: 1 Paper published on IEEE Access on Robotics Education in Germany! Read...',
          description: "",
          section: "News",},{id: "news-microphone-i-presented-a-paper-at-the-automatica-it-conference-in-parma-italy",
          title: ':microphone: I presented a paper at the Automatica.it conference in Parma, Italy!',
          description: "",
          section: "News",},{id: "news-microphone-i-gave-two-invited-talks-organized-an-invited-session-and-a-workshop-at-ieee-itsc-2026-in-naples-italy",
          title: ':microphone: I gave two invited talks, organized an invited session and a workshop...',
          description: "",
          section: "News",},{id: "news-robot-i-am-associate-editor-for-ieee-icra-2027-robot",
          title: ':robot: I am Associate Editor for IEEE ICRA 2027! :robot:',
          description: "",
          section: "News",},{id: "news-book-i-am-associate-editor-for-ieee-robotics-and-automation-letters-ra-l-book",
          title: ':book: I am Associate Editor for IEEE Robotics and Automation Letters (RA-L)! :book:...',
          description: "",
          section: "News",},{id: "news-racing-car-i-am-competition-chair-and-a-member-of-the-program-committee-of-the-ieee-intelligent-vehicles-symposium-iv-in-perth-australia-in-2027",
          title: ':racing_car: I am Competition Chair and a member of the Program Committee of...',
          description: "",
          section: "News",},{id: "news-microphone-i-gave-an-invited-talk-at-the-annual-meeting-of-the-alexander-von-humboldt-foundation-in-berlin-germany-de",
          title: ':microphone: I gave an invited talk at the annual meeting of the Alexander...',
          description: "",
          section: "News",},{id: "news-microphone-i-gave-an-invited-talk-at-the-university-of-padova-italy-watch-it-here-robot",
          title: ':microphone: I gave an invited talk at the University of Padova, Italy! Watch...',
          description: "",
          section: "News",},{id: "projects-project-1",
          title: 'project 1',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-project-2",
          title: 'project 2',
          description: "a project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-project-3-with-very-long-name",
          title: 'project 3 with very long name',
          description: "a project that redirects to another website",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-project-4",
          title: 'project 4',
          description: "another without an image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{id: "projects-project-5",
          title: 'project 5',
          description: "a project with a background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project/";
            },},{id: "projects-project-6",
          title: 'project 6',
          description: "a project with no image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_project/";
            },},{id: "projects-project-7",
          title: 'project 7',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_project/";
            },},{id: "projects-project-8",
          title: 'project 8',
          description: "an other project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_project/";
            },},{id: "projects-project-9",
          title: 'project 9',
          description: "another project with an image 🎉",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9_project/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6D%61%74%74%69%61.%70%69%63%63%69%6E%69%6E%69@%74%75%6D.%64%65", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=xtgKwEoAAAAJ", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/mattiapiccinini95", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/mattia-piccinini", "_blank");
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
