import test from 'node:test';
import assert from 'node:assert/strict';
import { searchProjects } from '../src/search.mjs';

const projects = [
  {
    title: 'Enterprise RAG Platform',
    category: 'AI',
    summary: 'Document question answering',
    stack: ['Python', 'LangChain'],
    highlights: ['Semantic retrieval'],
  },
  {
    title: 'ShopBase E-commerce',
    category: 'Full Stack',
    summary: 'Product catalog and cart',
    stack: ['React', 'Node.js'],
    highlights: ['Checkout flow'],
  },
  {
    title: 'Algo Trading',
    category: 'Trading',
    summary: 'Paper trading and market making',
    stack: ['C++', 'Python'],
    highlights: ['Spread quoting'],
  },
];

test('search matches stack terms case-insensitively', () => {
  assert.deepEqual(
    searchProjects(projects, 'langchain').map((project) => project.title),
    ['Enterprise RAG Platform'],
  );
});

test('search combines category and multiple terms', () => {
  assert.deepEqual(
    searchProjects(projects, 'react node.js', 'Full Stack').map((project) => project.title),
    ['ShopBase E-commerce'],
  );
  assert.equal(searchProjects(projects, 'python', 'Full Stack').length, 0);
});

test('empty search returns the selected category', () => {
  assert.equal(searchProjects(projects, '', 'All').length, 3);
  assert.equal(searchProjects(projects, '', 'Trading').length, 1);
});
