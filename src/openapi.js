// OpenAPI 3.0 spec for the FSR backend.
// Kept as a JS object so we don't need a YAML loader.

export const openapiSpec = {
  openapi: '3.0.3',
  info: {
    title: 'Formula Student Ruhuna — Backend API',
    version: '1.0.0',
    description:
      'REST API powering the official Formula Student Ruhuna (FSR / Marvel Crew) website. ' +
      'Provides public read endpoints for site content (team, projects, gallery, news, sponsors), ' +
      'public write endpoints for form submissions (sponsor inquiries, recruitment applications, ' +
      'contact messages), and token-protected admin endpoints to retrieve submissions.',
    contact: {
      name: 'Formula Student Ruhuna',
      email: 'contact.formulastudent.ruhuna@gmail.com',
    },
    license: { name: 'Proprietary' },
  },
  servers: [
    { url: 'http://localhost:4000', description: 'Local development' },
    { url: '/', description: 'Same origin (production behind nginx)' },
  ],
  tags: [
    { name: 'Health', description: 'Service health check' },
    { name: 'Content', description: 'Public site content (read-only)' },
    { name: 'Forms', description: 'Public form submissions (rate-limited)' },
    { name: 'Admin', description: 'Protected — bearer token required' },
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        description:
          'Send `Authorization: Bearer <ADMIN_TOKEN>` using the value of the backend `ADMIN_TOKEN` env var.',
      },
    },
    schemas: {
      Error: {
        type: 'object',
        properties: { error: { type: 'string', example: 'A valid email is required.' } },
        required: ['error'],
      },
      OkMessage: {
        type: 'object',
        properties: {
          ok: { type: 'boolean', example: true },
          message: { type: 'string', example: 'Message sent.' },
          id: { type: 'integer', example: 1 },
        },
        required: ['ok', 'message'],
      },
      Health: {
        type: 'object',
        properties: {
          status: { type: 'string', example: 'ok' },
          service: { type: 'string', example: 'fsr-backend' },
          time: { type: 'string', format: 'date-time' },
        },
      },

      Member: {
        type: 'object',
        properties: {
          id: { type: 'integer' },
          name: { type: 'string' },
          role: { type: 'string' },
          division: { type: 'string', nullable: true },
          affiliation: { type: 'string', nullable: true },
          photo: { type: 'string', nullable: true },
        },
      },
      Subteam: {
        type: 'object',
        properties: { name: { type: 'string' }, lead: { type: 'string' } },
      },
      Division: {
        type: 'object',
        properties: {
          id: { type: 'string', example: 'mechanical' },
          name: { type: 'string' },
          color: { type: 'string', enum: ['crimson', 'gold'] },
          subteams: { type: 'array', items: { $ref: '#/components/schemas/Subteam' } },
        },
      },
      Testimonial: {
        type: 'object',
        properties: {
          id: { type: 'integer' },
          quote: { type: 'string' },
          name: { type: 'string' },
          role: { type: 'string' },
        },
      },
      Team: {
        type: 'object',
        properties: {
          advisors: { type: 'array', items: { $ref: '#/components/schemas/Member' } },
          executive: { type: 'array', items: { $ref: '#/components/schemas/Member' } },
          divisions: { type: 'array', items: { $ref: '#/components/schemas/Division' } },
          testimonials: { type: 'array', items: { $ref: '#/components/schemas/Testimonial' } },
        },
      },

      ProjectSpec: {
        type: 'object',
        properties: {
          chassis: { type: 'string' },
          powertrain: { type: 'string' },
          suspension: { type: 'string' },
          battery: { type: 'string' },
          aerodynamics: { type: 'string' },
        },
      },
      TimelineEntry: {
        type: 'object',
        properties: { year: { type: 'integer' }, milestone: { type: 'string' } },
      },
      Project: {
        type: 'object',
        properties: {
          id: { type: 'integer' },
          slug: { type: 'string', example: 'leona-2' },
          name: { type: 'string' },
          tagline: { type: 'string' },
          status: { type: 'string' },
          year: { type: 'integer' },
          hero: { type: 'string', nullable: true },
          overview: { type: 'string' },
          specs: { $ref: '#/components/schemas/ProjectSpec' },
          designHighlights: { type: 'array', items: { type: 'string' } },
          timeline: { type: 'array', items: { $ref: '#/components/schemas/TimelineEntry' } },
          gallery: { type: 'array', items: { type: 'string' } },
        },
      },

      GalleryAlbum: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          title: { type: 'string' },
          description: { type: 'string' },
          cover: { type: 'string', nullable: true },
          assets: { type: 'array', items: { type: 'string' } },
        },
      },

      NewsItem: {
        type: 'object',
        properties: {
          id: { type: 'integer' },
          title: { type: 'string' },
          category: { type: 'string', example: 'Public Session' },
          date: { type: 'string', format: 'date' },
          excerpt: { type: 'string' },
          body: { type: 'string' },
        },
      },

      SponsorEntry: {
        type: 'object',
        properties: {
          name: { type: 'string' },
          logo: { type: 'string', nullable: true },
          url: { type: 'string', nullable: true },
        },
      },
      SponsorTier: {
        type: 'object',
        properties: {
          id: { type: 'string', example: 'gold' },
          name: { type: 'string', example: 'Gold Partners' },
          sponsors: { type: 'array', items: { $ref: '#/components/schemas/SponsorEntry' } },
        },
      },
      Sponsors: {
        type: 'object',
        properties: {
          tiers: { type: 'array', items: { $ref: '#/components/schemas/SponsorTier' } },
          packagePdfUrl: { type: 'string' },
        },
      },

      SponsorInquiry: {
        type: 'object',
        required: ['company', 'contactName', 'email'],
        properties: {
          company: { type: 'string', maxLength: 200 },
          contactName: { type: 'string', maxLength: 200 },
          email: { type: 'string', format: 'email' },
          phone: { type: 'string', maxLength: 60 },
          budgetTier: {
            type: 'string',
            enum: ['Platinum', 'Gold', 'Silver', 'Bronze', 'Custom'],
            default: 'Custom',
          },
          message: { type: 'string', maxLength: 5000 },
        },
      },
      SponsorInquiryRecord: {
        allOf: [
          { $ref: '#/components/schemas/SponsorInquiry' },
          {
            type: 'object',
            properties: {
              id: { type: 'integer' },
              createdAt: { type: 'string', format: 'date-time' },
            },
          },
        ],
      },

      Application: {
        type: 'object',
        required: ['fullName', 'email', 'motivation'],
        properties: {
          fullName: { type: 'string', maxLength: 200 },
          email: { type: 'string', format: 'email' },
          indexNumber: { type: 'string', maxLength: 60 },
          academicYear: { type: 'string', maxLength: 60 },
          division: {
            type: 'string',
            enum: ['Mechanical', 'Electrical', 'Simulation', 'Operations', 'Undecided'],
            default: 'Undecided',
          },
          subteam: { type: 'string', maxLength: 120 },
          skills: { type: 'string', maxLength: 2000 },
          motivation: { type: 'string', maxLength: 5000 },
        },
      },
      ApplicationRecord: {
        allOf: [
          { $ref: '#/components/schemas/Application' },
          {
            type: 'object',
            properties: {
              id: { type: 'integer' },
              createdAt: { type: 'string', format: 'date-time' },
            },
          },
        ],
      },

      ContactMessage: {
        type: 'object',
        required: ['name', 'email', 'message'],
        properties: {
          name: { type: 'string', maxLength: 200 },
          email: { type: 'string', format: 'email' },
          subject: { type: 'string', maxLength: 200 },
          message: { type: 'string', maxLength: 5000 },
        },
      },
      ContactMessageRecord: {
        allOf: [
          { $ref: '#/components/schemas/ContactMessage' },
          {
            type: 'object',
            properties: {
              id: { type: 'integer' },
              createdAt: { type: 'string', format: 'date-time' },
            },
          },
        ],
      },
    },
    responses: {
      BadRequest: {
        description: 'Validation failed',
        content: {
          'application/json': { schema: { $ref: '#/components/schemas/Error' } },
        },
      },
      Unauthorized: {
        description: 'Missing or invalid bearer token',
        content: {
          'application/json': { schema: { $ref: '#/components/schemas/Error' } },
        },
      },
      NotFound: {
        description: 'Resource not found',
        content: {
          'application/json': { schema: { $ref: '#/components/schemas/Error' } },
        },
      },
      TooMany: {
        description: 'Rate limit exceeded',
        content: {
          'application/json': { schema: { $ref: '#/components/schemas/Error' } },
        },
      },
    },
  },

  paths: {
    '/api/health': {
      get: {
        tags: ['Health'],
        summary: 'Service health check',
        responses: {
          200: {
            description: 'Healthy',
            content: {
              'application/json': { schema: { $ref: '#/components/schemas/Health' } },
            },
          },
        },
      },
    },

    '/api/team': {
      get: {
        tags: ['Content'],
        summary: 'Get team registry',
        description: 'Faculty advisors, Marvel Crew executive committee, divisions, and alumni testimonials.',
        responses: {
          200: {
            description: 'Team registry',
            content: {
              'application/json': { schema: { $ref: '#/components/schemas/Team' } },
            },
          },
        },
      },
    },

    '/api/projects': {
      get: {
        tags: ['Content'],
        summary: 'List all vehicle projects',
        responses: {
          200: {
            description: 'Array of projects',
            content: {
              'application/json': {
                schema: { type: 'array', items: { $ref: '#/components/schemas/Project' } },
              },
            },
          },
        },
      },
    },
    '/api/projects/{slug}': {
      get: {
        tags: ['Content'],
        summary: 'Get a single project by slug',
        parameters: [
          {
            name: 'slug',
            in: 'path',
            required: true,
            description: 'URL slug for the project (e.g. `leona-2`, `ev-project`).',
            schema: { type: 'string' },
            example: 'leona-2',
          },
        ],
        responses: {
          200: {
            description: 'Project detail',
            content: {
              'application/json': { schema: { $ref: '#/components/schemas/Project' } },
            },
          },
          404: { $ref: '#/components/responses/NotFound' },
        },
      },
    },

    '/api/gallery': {
      get: {
        tags: ['Content'],
        summary: 'List all gallery albums',
        responses: {
          200: {
            description: 'Array of albums',
            content: {
              'application/json': {
                schema: { type: 'array', items: { $ref: '#/components/schemas/GalleryAlbum' } },
              },
            },
          },
        },
      },
    },

    '/api/news': {
      get: {
        tags: ['Content'],
        summary: 'List news & updates (newest first)',
        responses: {
          200: {
            description: 'Array of news items',
            content: {
              'application/json': {
                schema: { type: 'array', items: { $ref: '#/components/schemas/NewsItem' } },
              },
            },
          },
        },
      },
    },

    '/api/sponsors': {
      get: {
        tags: ['Content'],
        summary: 'Get tiered sponsor registry + package PDF URL',
        responses: {
          200: {
            description: 'Sponsor registry',
            content: {
              'application/json': { schema: { $ref: '#/components/schemas/Sponsors' } },
            },
          },
        },
      },
    },
    '/api/sponsors/inquiry': {
      post: {
        tags: ['Forms'],
        summary: 'Submit a sponsorship inquiry',
        description: 'Routes to the FSR Public Relations team. Rate-limited.',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/SponsorInquiry' },
              example: {
                company: 'Acme Motors',
                contactName: 'Jane Doe',
                email: 'jane@acme.example',
                phone: '+94 77 000 0000',
                budgetTier: 'Gold',
                message: 'Interested in title sponsorship for the EV programme.',
              },
            },
          },
        },
        responses: {
          201: {
            description: 'Inquiry received',
            content: {
              'application/json': { schema: { $ref: '#/components/schemas/OkMessage' } },
            },
          },
          400: { $ref: '#/components/responses/BadRequest' },
          429: { $ref: '#/components/responses/TooMany' },
        },
      },
    },

    '/api/applications': {
      post: {
        tags: ['Forms'],
        summary: 'Submit a recruitment application',
        description: 'Public recruitment endpoint. Rate-limited.',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/Application' },
              example: {
                fullName: 'Kavindu Perera',
                email: 'kavindu@example.com',
                indexNumber: 'EG/2022/0001',
                academicYear: 'E/22',
                division: 'Electrical',
                subteam: 'High Voltage',
                skills: 'Altium, MATLAB, Python, embedded C',
                motivation: 'Want to lead BMS development for the EV programme.',
              },
            },
          },
        },
        responses: {
          201: {
            description: 'Application received',
            content: {
              'application/json': { schema: { $ref: '#/components/schemas/OkMessage' } },
            },
          },
          400: { $ref: '#/components/responses/BadRequest' },
          429: { $ref: '#/components/responses/TooMany' },
        },
      },
    },

    '/api/contact': {
      post: {
        tags: ['Forms'],
        summary: 'Submit a general contact message',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/ContactMessage' },
              example: {
                name: 'Reporter X',
                email: 'reporter@news.example',
                subject: 'Media coverage request',
                message: 'Would like to feature FSR in our motorsports column.',
              },
            },
          },
        },
        responses: {
          201: {
            description: 'Message sent',
            content: {
              'application/json': { schema: { $ref: '#/components/schemas/OkMessage' } },
            },
          },
          400: { $ref: '#/components/responses/BadRequest' },
          429: { $ref: '#/components/responses/TooMany' },
        },
      },
    },

    '/api/admin/inquiries': {
      get: {
        tags: ['Admin'],
        summary: 'List all sponsor inquiries',
        security: [{ bearerAuth: [] }],
        responses: {
          200: {
            description: 'All inquiries',
            content: {
              'application/json': {
                schema: { type: 'array', items: { $ref: '#/components/schemas/SponsorInquiryRecord' } },
              },
            },
          },
          401: { $ref: '#/components/responses/Unauthorized' },
        },
      },
    },
    '/api/admin/applications': {
      get: {
        tags: ['Admin'],
        summary: 'List all recruitment applications',
        security: [{ bearerAuth: [] }],
        responses: {
          200: {
            description: 'All applications',
            content: {
              'application/json': {
                schema: { type: 'array', items: { $ref: '#/components/schemas/ApplicationRecord' } },
              },
            },
          },
          401: { $ref: '#/components/responses/Unauthorized' },
        },
      },
    },
    '/api/admin/messages': {
      get: {
        tags: ['Admin'],
        summary: 'List all contact messages',
        security: [{ bearerAuth: [] }],
        responses: {
          200: {
            description: 'All messages',
            content: {
              'application/json': {
                schema: { type: 'array', items: { $ref: '#/components/schemas/ContactMessageRecord' } },
              },
            },
          },
          401: { $ref: '#/components/responses/Unauthorized' },
        },
      },
    },
  },
};
