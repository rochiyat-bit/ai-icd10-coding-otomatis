import { ICDCode } from '@/models';
import { Op } from 'sequelize';

export interface SearchICDParams {
  query: string;
  type?: 'diagnosis' | 'procedure';
  category?: string;
  limit?: number;
}

export async function searchICDCodes(params: SearchICDParams) {
  try {
    const { query, type, category, limit = 20 } = params;

    const where: any = {
      isActive: true,
    };

    // Add type filter
    if (type) {
      where.type = type;
    }

    // Add category filter
    if (category) {
      where.category = category;
    }

    // Search query
    if (query) {
      where[Op.or] = [
        { code: { [Op.iLike]: `%${query}%` } },
        { description: { [Op.iLike]: `%${query}%` } },
        { longDescription: { [Op.iLike]: `%${query}%` } },
        { keywords: { [Op.contains]: [query.toLowerCase()] } },
        { synonyms: { [Op.contains]: [query.toLowerCase()] } },
      ];
    }

    const codes = await ICDCode.findAll({
      where,
      limit,
      order: [['code', 'ASC']],
    });

    return { success: true, data: codes };
  } catch (error) {
    throw new Error(`Failed to search ICD codes: ${error}`);
  }
}

export async function getICDCodeByCode(code: string) {
  try {
    const icdCode = await ICDCode.findOne({
      where: { code: code.toUpperCase() },
    });

    if (!icdCode) {
      return { success: false, error: 'ICD code not found' };
    }

    return { success: true, data: icdCode };
  } catch (error) {
    throw new Error(`Failed to fetch ICD code: ${error}`);
  }
}

export async function getICDCodeById(id: string) {
  try {
    const icdCode = await ICDCode.findByPk(id);

    if (!icdCode) {
      return { success: false, error: 'ICD code not found' };
    }

    return { success: true, data: icdCode };
  } catch (error) {
    throw new Error(`Failed to fetch ICD code: ${error}`);
  }
}

export async function getICDCategories() {
  try {
    const categories = await ICDCode.findAll({
      attributes: [
        'category',
        [ICDCode.sequelize!.fn('COUNT', ICDCode.sequelize!.col('id')), 'codeCount'],
      ],
      where: { isActive: true },
      group: ['category'],
      order: [['category', 'ASC']],
      raw: true,
    });

    // Map categories to descriptions
    const categoryDescriptions: { [key: string]: string } = {
      'A00-A09': 'Intestinal infectious diseases',
      'A15-A19': 'Tuberculosis',
      'A30-A49': 'Other bacterial diseases',
      'A50-A64': 'Infections with sexual transmission',
      'B15-B19': 'Viral hepatitis',
      'B20-B24': 'HIV disease',
      'B25-B34': 'Other viral diseases',
      'B50-B64': 'Protozoal diseases',
      'B65-B83': 'Helminthiases',
      'B85-B89': 'Pediculosis, acariasis and other infestations',
      'C00-C14': 'Malignant neoplasms of lip, oral cavity and pharynx',
      'C15-C26': 'Malignant neoplasms of digestive organs',
      'C30-C39': 'Malignant neoplasms of respiratory and intrathoracic organs',
      'C43-C44': 'Melanoma and other malignant neoplasms of skin',
      'C50': 'Malignant neoplasm of breast',
      'C53-C58': 'Malignant neoplasms of female genital organs',
      'C61-C63': 'Malignant neoplasms of male genital organs',
      'C64-C68': 'Malignant neoplasms of urinary tract',
      'C70-C72': 'Malignant neoplasms of brain and CNS',
      'C73-C75': 'Malignant neoplasms of thyroid and other endocrine glands',
      'C81-C96': 'Malignant neoplasms of lymphoid, hematopoietic and related tissue',
      'D00-D09': 'In situ neoplasms',
      'D10-D36': 'Benign neoplasms',
      'E00-E89': 'Endocrine, nutritional and metabolic diseases',
      'I00-I99': 'Diseases of the circulatory system',
      'J00-J99': 'Diseases of the respiratory system',
      'K00-K93': 'Diseases of the digestive system',
      'M00-M99': 'Diseases of the musculoskeletal system',
      'N00-N99': 'Diseases of the genitourinary system',
      'O00-O99': 'Pregnancy, childbirth and the puerperium',
      'S00-T88': 'Injury, poisoning and certain other consequences of external causes',
    };

    const enrichedCategories = categories.map((cat: any) => ({
      category: cat.category,
      description: categoryDescriptions[cat.category] || 'Other',
      codeCount: parseInt(cat.codeCount),
    }));

    return { success: true, data: enrichedCategories };
  } catch (error) {
    throw new Error(`Failed to fetch categories: ${error}`);
  }
}

export async function getPopularICDCodes(limit = 10) {
  try {
    // This would normally join with coding_results to get actual usage stats
    // For now, we'll return random popular codes
    const codes = await ICDCode.findAll({
      where: { isActive: true },
      limit,
      order: ICDCode.sequelize!.random(),
    });

    return { success: true, data: codes };
  } catch (error) {
    throw new Error(`Failed to fetch popular codes: ${error}`);
  }
}

export default {
  searchICDCodes,
  getICDCodeByCode,
  getICDCodeById,
  getICDCategories,
  getPopularICDCodes,
};
