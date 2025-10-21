src/
│
├── domain/
│   ├── entities/
│   │   ├── user.entity.ts
│   │   ├── product.entity.ts
│   │   └── category.entity.ts
│   │
│   ├── repositories/
│   │   ├── user.repository.ts         # interface (abstract class)
│   │   ├── product.repository.ts
│   │   └── category.repository.ts
│   │
│   ├── value-objects/
│   │   ├── email.vo.ts
│   │   └── price.vo.ts
│   │
│   └── services/
│       └── domain-service.ts          # business logic độc lập hạ tầng
│
├── application/
│   ├── dto/
│   │   ├── create-user.dto.ts
│   │   ├── update-user.dto.ts
│   │   └── ...
│   │
│   ├── use-cases/
│   │   ├── user/
│   │   │   ├── create-user.usecase.ts
│   │   │   ├── update-user.usecase.ts
│   │   │   ├── get-user.usecase.ts
│   │   │   └── delete-user.usecase.ts
│   │   ├── product/
│   │   │   ├── create-product.usecase.ts
│   │   │   └── ...
│   │   └── ...
│   │
│   └── services/
│       └── auth.service.ts
│
├── infrastructure/
│   ├── database/
│   │   ├── prisma/
│   │   │   ├── prisma.module.ts
│   │   │   ├── prisma.service.ts
│   │   │   └── prisma.schema
│   │   └── migrations/
│   │
│   ├── repositories/
│   │   ├── prisma/
│   │   │   ├── prisma-user.repository.ts
│   │   │   ├── prisma-product.repository.ts
│   │   │   └── prisma-category.repository.ts
│   │
│   ├── auth/
│   │   ├── jwt.strategy.ts
│   │   ├── jwt.guard.ts
│   │   ├── jwt.config.ts
│   │   └── bcrypt.service.ts
│   │
│   ├── config/
│   │   ├── app.config.ts
│   │   ├── database.config.ts
│   │   └── env.validation.ts
│   │
│   └── mappers/
│       ├── user.mapper.ts
│       └── product.mapper.ts
│
├── presentation/
│   ├── controllers/
│   │   ├── user.controller.ts
│   │   ├── auth.controller.ts
│   │   └── product.controller.ts
│   │
│   ├── interceptors/
│   │   └── response.interceptor.ts
│   │
│   ├── filters/
│   │   └── exception.filter.ts
│   │
│   └── guards/
│       └── roles.guard.ts
│
├── shared/
│   ├── constants/
│   │   ├── messages.constant.ts
│   │   └── roles.constant.ts
│   │
│   ├── utils/
│   │   ├── date.util.ts
│   │   └── string.util.ts
│   │
│   └── types/
│       └── base-response.type.ts
│
├── app.module.ts
├── main.ts
└── config.env

Presentation  -->  Application  -->  Domain  <--->  Infrastructure
     ↑                ↑              ↑
     |                |              |
  Controller        Use Case      Entity + Repo Interface
     |                |              |
     ↓                ↓              ↓
  (gọi) ----------> (xử lý) -----> (logic, repo) ----> (implementation)

