const UID = 'api::article.article';

module.exports = {
  register() {},

  async bootstrap({ strapi }) {
    const role = await strapi.db
      .query('plugin::users-permissions.role')
      .findOne({ where: { type: 'public' } });

    if (role) {
      for (const action of [`${UID}.find`, `${UID}.findOne`]) {
        const exists = await strapi.db
          .query('plugin::users-permissions.permission')
          .findOne({ where: { action, role: role.id } });
        if (!exists) {
          await strapi.db
            .query('plugin::users-permissions.permission')
            .create({ data: { action, role: role.id } });
        }
      }
    }

    if ((await strapi.documents(UID).count({})) === 0) {
      const seed = [
        ['Hello Strapi', 'hello-strapi', 'First article served from Strapi and rendered by Next.js.'],
        ['Second post', 'second-post', 'Edit or add articles in the admin panel and refresh the Next.js page.'],
        ['Third post', 'third-post', 'Content is fetched server-side on every request.'],
      ];
      for (const [title, slug, content] of seed) {
        await strapi.documents(UID).create({ data: { title, slug, content }, status: 'published' });
      }
    }
  },
};
