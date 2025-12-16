import { IResultPaginated } from "../../electron/dtos/Pagination";
import { paginate } from 'arrpag'

export const resultPaginated = async (content: any, page: number, perPage: number): 
Promise<IResultPaginated> => {
  const pagination = paginate(content, page, perPage)
  const successResponse = {
    status: 200,
    message: "Lista retornada com sucesso"
  }

  return {
    data: (content.length === 0) ? [] : pagination.results,
    totalItems: pagination.totalResults,
    return: successResponse,
    paginator: {
      currentPage: pagination.currentPage,
      pages: pagination.pages,
      nextPage: pagination.nextPage,
      prevPage: pagination.prevPage,
      perPage: pagination.perPage,
      totalResults: pagination.totalResults, 
      totalCurrentResults: pagination.totalCurrentResults 
    }
  }
}