import { paginate } from 'arrpag';
import IResultPaginated from '../dtos/ResultPaginated';

export async function ResultPaginated(content: any[], page: number, perPage: number):
    Promise<IResultPaginated>
{
    const pagination = paginate(content, page, perPage);
    return {
        data: (content.length === 0 ) ? [] : pagination.results,
        message: 'success!',
        totalItems: pagination.totalResults,
        paginator: {
            pages: pagination.pages,
            perPage: pagination.perPage,
            totalCurrentResults: pagination.totalCurrentResults,
            currentPage: pagination.currentPage,
            prevPage: pagination.prevPage,
            nextPage: pagination.nextPage 
        }

    }
}

