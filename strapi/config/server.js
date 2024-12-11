module.exports = ({ env }) => ({
  host: env('HOST', '0.0.0.0'),
  port: env.int('PORT', 1337),
  app: {
    keys: env.array('zOl8IyAeArd6r9Ty1S3dvg==,vqaCvpzOcLpps3O4H9QhIw==,3iC6je6X25DP2cSFh3WQJg==,eq8Wh2u0szPOjSXcoHYu3Q=='),
  },
  webhooks: {
    populateRelations: env.bool('WEBHOOKS_POPULATE_RELATIONS', false),
  },
});
