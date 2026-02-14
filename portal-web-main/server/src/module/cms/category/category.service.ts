import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { CategoryEntity } from './entities/category.entity';
import { CreateCategoryDto, UpdateCategoryDto, CategoryListDto } from './dto/category.dto';

@Injectable()
export class CategoryService {
  constructor(
    @InjectRepository(CategoryEntity)
    private categoryRepository: Repository<CategoryEntity>,
  ) {}

  async create(createDto: CreateCategoryDto, userName: string): Promise<CategoryEntity> {
    const category = this.categoryRepository.create({
      ...createDto,
      createBy: userName,
    });
    return this.categoryRepository.save(category);
  }

  async update(updateDto: UpdateCategoryDto, userName: string): Promise<CategoryEntity> {
    const category = await this.categoryRepository.findOne({
      where: { categoryId: updateDto.categoryId, delFlag: '0' },
    });
    if (!category) {
      throw new Error('分类不存在');
    }
    Object.assign(category, updateDto, { updateBy: userName });
    return this.categoryRepository.save(category);
  }

  async delete(categoryId: number, userName: string): Promise<void> {
    await this.categoryRepository.update(
      { categoryId },
      { delFlag: '1', updateBy: userName },
    );
  }

  async findOne(categoryId: number): Promise<CategoryEntity> {
    return this.categoryRepository.findOne({
      where: { categoryId, delFlag: '0' },
    });
  }

  async findList(query: CategoryListDto) {
    const { pageNum = 1, pageSize = 10, categoryName, status } = query;
    
    const where: any = { delFlag: '0' };
    if (categoryName) where.categoryName = Like(`%${categoryName}%`);
    if (status) where.status = status;

    const [list, total] = await this.categoryRepository.findAndCount({
      where,
      order: { sortOrder: 'ASC', createTime: 'DESC' },
      skip: (pageNum - 1) * pageSize,
      take: pageSize,
    });

    return { list, total, pageNum, pageSize };
  }

  async findAll(): Promise<CategoryEntity[]> {
    return this.categoryRepository.find({
      where: { delFlag: '0', status: '1' },
      order: { sortOrder: 'ASC' },
    });
  }

  async findByCode(categoryCode: string): Promise<CategoryEntity> {
    return this.categoryRepository.findOne({
      where: { categoryCode, delFlag: '0', status: '1' },
    });
  }

  async findTree(): Promise<CategoryEntity[]> {
    const categories = await this.categoryRepository.find({
      where: { delFlag: '0', status: '1' },
      order: { sortOrder: 'ASC' },
    });
    return this.buildTree(categories, 0);
  }

  async findChildren(parentId: number): Promise<CategoryEntity[]> {
    return this.categoryRepository.find({
      where: { parentId, delFlag: '0', status: '1' },
      order: { sortOrder: 'ASC' },
    });
  }

  private buildTree(categories: CategoryEntity[], parentId: number): CategoryEntity[] {
    const tree: CategoryEntity[] = [];
    for (const category of categories) {
      if (category.parentId === parentId) {
        const children = this.buildTree(categories, category.categoryId);
        if (children.length > 0) {
          (category as any).children = children;
        }
        tree.push(category);
      }
    }
    return tree;
  }
}
