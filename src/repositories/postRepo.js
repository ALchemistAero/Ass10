import prisma from '../config/db.js';

export async function getAll(options) {
  const { search, sortBy, order, offset, limit, completed } = options;

  const where = {};

  if (completed !== undefined) {
    where.completed = completed;
  }

  if (search) {
    where.OR = [
      { title: { contains: search } },
      { content: { contains: search } },
    ];
  }

  const validSortFields = ['id', 'title', 'content', 'createdAt'];
  const sortField = validSortFields.includes(sortBy) ? sortBy : 'id';

  const sortOrder = order === 'desc' ? 'desc' : 'asc';

  const results = await prisma.post.findMany({
    where,
    orderBy: {
      [sortField]: sortOrder,
    },
    skip: offset,
    take: limit,
  });

  return results;
}

export async function getById(id) {
  return prisma.post.findUnique({
    where: { id },
  });
}

export async function create(postData) {
  return prisma.post.create({
    data: postData,
  });
}

export async function update(id, updatedData) {
  try {
    return await prisma.post.update({
      where: { id },
      data: updatedData,
    });
  } catch (error) {
    if (error.code === 'P2025') return null;
    throw error;
  }
}

export async function remove(id) {
  try {
    return await prisma.post.delete({
      where: { id },
    });
  } catch (error) {
    if (error.code === 'P2025') return null;
    throw error;
  }
}