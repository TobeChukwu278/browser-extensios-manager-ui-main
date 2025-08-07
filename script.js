const extensionList = [
    {
        extensionListTitle: 'DevLens',
        extensionListDescription: ' Quickly inspect page layouts and visualize element boundaries.',
        extensionListImage: './assets/images/logo-devlens.svg'
    },
    {
        extensionListTitle: 'StyleSpy',
        extensionListDescription: 'Instantly analyze and copy CSS from any webpage element.',
        extensionListImage: './assets/images/logo-style-spy.svg'
    },
    {
        extensionListTitle: 'SpeedBoost',
        extensionListDescription: 'Optimizes browser resource usage to accelerate page loading.',
        extensionListImage: './assets/images/logo-speed-boost.svg'
    },
    {
        extensionListTitle: 'JSONWizard',
        extensionListDescription: 'Formats, validates, and prettifies JSON responses in-browser.',
        extensionListImage: './assets/images/logo-json-wizard.svg'
    },
    {
        extensionListTitle: 'TabMaster Pro',
        extensionListDescription: 'Organizes browser tabs into groups and sessions.',
        extensionListImage: './assets/images/logo-tab-master-pro.svg'
    },
    {
        extensionListTitle: 'ViewportBuddy',
        extensionListDescription: 'Simulates various screen resolutions directly within the browser.',
        extensionListImage: './assets/images/logo-viewport-buddy.svg'
    },
    {
        extensionListTitle: 'Markup Notes',
        extensionListDescription: 'Enables annotation and notes directly onto webpages for collaborative debugging.',
        extensionListImage: './assets/images/logo-markup-notes.svg'
    },
    {
        extensionListTitle: 'GridGuides',
        extensionListDescription: 'Overlay customizable grids and alignment guides on any webpage.',
        extensionListImage: './assets/images/logo-grid-guides.svg'
    },
    {
        extensionListTitle: 'Palette Picker',
        extensionListDescription: 'Instantly extracts color palettes from any webpage.',
        extensionListImage: './assets/images/logo-devlens.svg'
    },
    {
        extensionListTitle: 'LinkChecker',
        extensionListDescription: 'Scans and highlights broken links on any page.',
        extensionListImage: './assets/images/logo-palette-picker.svg'
    },
    {
        extensionListTitle: 'DOM Snapshot',
        extensionListDescription: 'Capture and export DOM structures quickly.',
        extensionListImage: './assets/images/logo-dom-snapshot.svg'
    },
    {
        extensionListTitle: 'ConsolePlus',
        extensionListDescription: ' Enhanced developer console with advanced filtering and logging.',
        extensionListImage: './assets/images/logo-dom-snapshot.svg'
    }
]

const extensions = document.getElementById('extensionList');


const ul = document.createElement('ul');
ul.className = 'extensionListContainer'
extensionList.forEach(item => {
    const li = document.createElement('li');
    li.className = 'extensionListItem';
    li.innerHTML = `
    <div class='title'>
        <img class='titleImg' src=${item.extensionListImage} alt=${item.extensionListTitle} />
        <div>
            <h4 class='extensionListTitle'>${item.extensionListTitle}</h4>
            <p>${item.extensionListDescription}</p>
        </div>
    </div>

    <div class='action'>
        <button class='removeBtn'>Remove</button>

        <div class='toggleWrapper' onclick="this.classList.toggle('active')">
            <div class='toggleCircle'></div>
        </div>
    </div>
    `
    ul.appendChild(li);
})

extensions.appendChild(ul);

const filterButtonContainer = document.querySelector('.filterButtons')

const allListItems = document.querySelectorAll('li');

filterButtonContainer.addEventListener('click', (event) => {
    // check if the clicked elemen is a button
    if (event.target.tagName === 'BUTTON') {
        const filter = event.target.dataset.filter;

        // loop through all the list items and apply the filter

        allListItems.forEach(item => {
            // find the toggle button inside the current list item
            const toggleButton = item.querySelector('.toggleWrapper')

            // 'All' filter: show everything
            if (filter === 'all') {
                item.classList.remove('hidden');
            }

            // 'Active' filter: show items with the 'active' class
            else if (filter === 'active') {
                if (toggleButton && toggleButton.classList.contains('active')) {
                    item.classList.remove('hidden');
                } else {
                    item.classList.add('hidden');
                }
            }

            // 'Inactive' filter: show items without the 'active' class
            else if (filter === 'inactive') {
                if (toggleButton && !toggleButton.classList.contains('active')) {
                    item.classList.remove('hidden');
                } else {
                    item.classList.add('hidden');
                }
            }
        })
    }
})


// theme toggle button
const themeToggleBtn = document.getElementById('themeToggle');
const lightModeBtn = document.querySelector('.lightIcon')
const darkModeBtn = document.querySelector('.darkIcon')
const body = document.body;

// Load the saved theme from local storage
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    body.classList.add(savedTheme);
    lightModeBtn.classList.add('hidden')
    darkModeBtn.classList.remove('hidden')
}

// add a click event listener to the button
themeToggleBtn.addEventListener('click', () => {
    // check if the body already has the darkTheme class
    const isDark = body.classList.toggle('darkTheme');

    // toggle the icon visibility
    lightModeBtn.classList.toggle('hidden');
    darkModeBtn.classList.toggle('hidden')

    // save the new theme preference
    if (isDark) {
        localStorage.setItem('theme', 'themeToggle');
        // darkModeBtn.classList.remove('hidden')
    } else {
        localStorage.setItem('theme', '');
        // lightModeBtn.classList.add('hidden')
    }
})



