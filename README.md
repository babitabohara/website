# babita.com.np

Babita Bohara's website and blog, built with [Hugo](https://gohugo.io/). Every change to the `main` branch is published automatically in a minute or two.

## Write a blog post (in the browser)

1. **[Click here to start a new post](https://github.com/babitabohara/website/new/main/content/blog?filename=my-post-name.md&value=---%0Atitle%3A%20%22My%20post%20title%22%0Adate%3A%202027-01-01%0Adescription%3A%20%22One%20sentence%20about%20the%20post.%22%0Atags%3A%20%5B%22Climate%22%2C%20%22GIS%22%5D%0Adraft%3A%20false%0A---%0A%0AWrite%20your%20post%20here.%0A)**. The template is already filled in.
2. Change the file name. `flood-warning-basics.md` becomes `babita.com.np/blog/flood-warning-basics/`.
3. Change the title, date, description and tags, then write in Markdown. The **Preview** tab shows how it reads.
4. Press **Commit changes**.

Set `draft: true` to save a post without publishing it. To edit a post, open it in [`content/blog`](content/blog) and press the pencil.

**Photos:** upload to [`static/images/blog`](static/images/blog), then write `![What the photo shows](/images/blog/photo.jpg "Optional caption")`.
**Cover image:** add `image: "/images/blog/photo.jpg"` and `imageAlt: "What the photo shows"` between the `---` lines.
**Work period line:** add `period: "About my work on …, July 2025 to May 2026"` to show it under the date.
**Key points:** add `keypoints:` with two or three short lines to show a summary box. Search engines and AI assistants use it too.
**Share image:** a card with the post title is made automatically for Facebook and LinkedIn. To use a photo, add `image: "/images/blog/photo.jpg"`.
**Later changes:** add `updated: 2027-01-31` to show an "Updated" date under the original one.
**Sources:** write `[^name]` in the text and `[^name]: Author (year). Title.` at the end. They number themselves.
**Bar chart:** copy a `{{< bars … >}}` block from [`canal-design-tarahara.md`](content/blog/canal-design-tarahara.md) and change the lines.
**Examples** of headings, tables, code, formulas and Nepali text: [`writing-guide.md`](content/blog/writing-guide.md).

## Update the profile

| To change | Edit |
|---|---|
| Intro, About, skills, email, links | [`data/profile.yaml`](data/profile.yaml) |
| Jobs | [`data/experience.yaml`](data/experience.yaml) |
| Projects | [`data/projects.yaml`](data/projects.yaml) |
| News coverage | [`data/news.yaml`](data/news.yaml) |
| Education, training, leadership | [`data/education.yaml`](data/education.yaml) |
| Landscape strip | [`data/work.yaml`](data/work.yaml) |
| Organization logos | Add a PNG to `static/images/logos` and name it under `logos:` in `experience.yaml` or `logo:` in `education.yaml` |
| CV | Replace `static/Babita_Bohara_CV.pdf` |
| Photo | Replace `static/images/babita-bohara.jpg` |

Do not edit a `public` folder. The site is generated from the files above.

## Preview on a computer (optional)

Install Hugo, then run `hugo server -D` and open http://localhost:1313. `-D` also shows drafts.
