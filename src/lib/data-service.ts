import { supabase } from "./supabase";

export const dataService = {
  // Работа с авто
  async fetchCars() {
    const { data, error } = await supabase.from('cars').select('*');
    if (error) throw error;
    return data;
  },
  async upsertCar(car: any) {
    const { data, error } = await supabase.from('cars').upsert(car);
    if (error) throw error;
    return data;
  },
  async deleteCar(id: string) {
    const { error } = await supabase.from('cars').delete().eq('id', id);
    if (error) throw error;
  },

  // Работа с контентом (CMS)
  async fetchContent(sectionKey: string) {
    const { data, error } = await supabase.from('content').select('data').eq('section_key', sectionKey).single();
    return data?.data || {};
  },
  async updateContent(sectionKey: string, data: any) {
    const { error } = await supabase.from('content').upsert({ section_key: section_key, data });
    if (error) throw error;
  },

  async uploadImage(file: File) {
    const fileName = `${Date.now()}_${file.name.replace(/[^a-zA-Z0-9.]/g, '_')}`;
    const { data, error } = await supabase.storage
      .from('cars-images')
      .upload(fileName, file);
      
    if (error) {
      console.error("Supabase Storage Error:", error);
      throw error;
    }
    
    const { data: publicUrl } = supabase.storage
      .from('cars-images')
      .getPublicUrl(fileName);
      
    return publicUrl.publicUrl;
  }
};
