import siteConfig from '@config/site';
import {
  DEFAULT_LOCALE,
  LOCALE_LABELS,
  SUPPORTED_LOCALES,
  type LocaleCode,
} from '@config/locales';

type UiDictionary = Record<string, string>;

const fallbackTexts: UiDictionary = {
  'ui.profile': 'Perfil',
  'ui.projects': 'Proyectos',
  'ui.projects_title': 'Proyectos',
  'ui.projects_description': 'Proyectos destacados y experimentos',
  'ui.contacts': 'Contacto',
  'ui.about': 'Acerca de',
  'ui.technology': 'Tecnología',
  'ui.technology_posts': 'Posts de Tecnología',
  'ui.technology_description': 'Últimos posts sobre tecnología, programación y desarrollo',
  'ui.blog': 'Blog',
  'ui.blog_posts': 'Posts del Blog',
  'ui.blog_description': 'Pensamientos personales, experiencias y reflexiones',
  'ui.not_found': 'Post no encontrado',
  'ui.no_posts': 'Aún no hay posts',
  'ui.search': 'Buscar',
  'ui.search_placeholder': 'Buscar...',
  'ui.prev': 'Anterior',
  'ui.next': 'Siguiente',
  'ui.back': 'Atrás',
  'ui.top': 'Arriba',
  'ui.search_results_heading': 'Resultados de búsqueda',
  'ui.search_no_results': 'No se encontraron resultados',
  'ui.page_not_found': 'Página no encontrada',
  'ui.404_message': 'La página que buscas no existe.',
  'ui.ai_warning': 'El contenido de este material está escrito o traducido con IA',
  'ui.contents': 'Contenido',
  'ui.all_posts': 'Todos los Posts',
  'ui.view_posts': 'Ver Posts',
  'ui.view_profile': 'Ver Perfil',
  'ui.back_to_posts': 'Volver a Posts',
  'ui.description': 'Bienvenido/a a mi blog personal desarrollado con Astro y Tailwind, donde comparto mi experiencia, proyectos y aprendizajes como ingeniero informático y desarrollador de software. Este espacio tiene como objetivo documentar mi camino profesional, mis proyectos y mis intereses en tecnología, especialmente desarrollo mobile, web y herramientas modernas para construir aplicaciones.',
};

const getLocalizedValue = <T>(
  record: Record<LocaleCode, T>,
  code: LocaleCode,
): T => {
  return record[code] ?? record[DEFAULT_LOCALE];
};

const getCategoryLabel = (
  categoryId: string,
  code: LocaleCode,
  fallback: string,
): string => {
  const category = siteConfig.categories[categoryId];
  if (!category) {
    return fallback;
  }

  return (
    category.label?.[code] ??
    category.label?.[DEFAULT_LOCALE] ??
    fallback
  );
};

const getCategoryDescription = (
  categoryId: string,
  code: LocaleCode,
  fallback: string,
): string => {
  const category = siteConfig.categories[categoryId];
  if (!category) {
    return fallback;
  }

  return (
    category.description?.[code] ??
    category.description?.[DEFAULT_LOCALE] ??
    fallback
  );
};

const localeOverrides: Partial<Record<LocaleCode, Partial<UiDictionary>>> = {};

const buildDictionary = (code: LocaleCode): UiDictionary => {
  const base: UiDictionary = { ...fallbackTexts };

  base.name = getLocalizedValue(siteConfig.author.name, code);
  base['ui.description'] = getLocalizedValue(siteConfig.description, code);

  base['ui.blog'] = getCategoryLabel('blog', code, base['ui.blog']);
  base['ui.blog_description'] = getCategoryDescription(
    'blog',
    code,
    base['ui.blog_description'],
  );

  const overrides = localeOverrides[code] ?? {};
  const result: UiDictionary = {
    ...base,
  };
  
  // Apply overrides only for defined values
  Object.entries(overrides).forEach(([key, value]) => {
    if (value !== undefined) {
      result[key] = value;
    }
  });
  
  return result;
};

export const languages: Record<LocaleCode, string> = { ...LOCALE_LABELS };

export const defaultLang = siteConfig.defaultLanguage ?? DEFAULT_LOCALE;

export const ui = SUPPORTED_LOCALES.reduce<Record<LocaleCode, UiDictionary>>(
  (acc, code) => {
    acc[code] = buildDictionary(code);
    return acc;
  },
  {} as Record<LocaleCode, UiDictionary>,
);

export const showDefaultLang = false;
