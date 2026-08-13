const projects = [
  {
    title: "Meme Generator",
    description: "Create custom memes by adding your own top/bottom captions to any image.",
    liveUrl: "https://ritikavarma098-pixel.github.io/meme-generator/",
    codeUrl: "https://github.com/ritikavarma098-pixel/meme-generator"
  },
  {
    title: "To-Do List",
    description: "Add, complete, and delete tasks — saved automatically so they persist across refreshes.",
    liveUrl: "https://ritikavarma098-pixel.github.io/todo-list/",
    codeUrl: "https://github.com/ritikavarma098-pixel/todo-list"
  }
  // Add more projects here as you deploy them, following the same format
];

const projectGrid = document.getElementById('project-grid');

projects.forEach(function(project) {
  const card = document.createElement('div');
  card.className = 'project-card';

  const title = document.createElement('h3');
  title.textContent = project.title;

  const desc = document.createElement('p');
  desc.textContent = project.description;

  const links = document.createElement('div');
  links.className = 'project-links';

  const liveLink = document.createElement('a');
  liveLink.href = project.liveUrl;
  liveLink.target = '_blank';
  liveLink.className = 'link-live';
  liveLink.textContent = 'Live Demo';

  const codeLink = document.createElement('a');
  codeLink.href = project.codeUrl;
  codeLink.target = '_blank';
  codeLink.className = 'link-code';
  codeLink.textContent = 'Code';

  links.appendChild(liveLink);
  links.appendChild(codeLink);

  card.appendChild(title);
  card.appendChild(desc);
  card.appendChild(links);

  projectGrid.appendChild(card);
});