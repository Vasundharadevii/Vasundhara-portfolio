// Single source of truth for personal details and links.
// Every link on the site reads from here. A link left as an empty string
// is hidden everywhere, so the site never shows a dead link.

export const profile = {
  name: 'Vasundhara Devi Somarouthu',
  shortName: 'Vasundhara',
  roles: ['Software Developer', 'AI Engineering', 'Full-Stack Development'],
  email: 'vasundharasomarouthu@gmail.com',
  linkedin: 'https://www.linkedin.com/in/vasundharadevisomarouthu',
  github: 'https://github.com/Vasundharadevii',
  resume: import.meta.env.BASE_URL + 'Vasundhara_Devi_Somarouthu_Resume.pdf',
  resumeFileName: 'Vasundhara_Devi_Somarouthu_Resume.pdf',
  photo: import.meta.env.BASE_URL + 'images/vasundhara.webp',
}
