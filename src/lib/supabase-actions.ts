"use server";

import { supabase, FunnelLead } from './supabase';

/**
 * Salva os dados do lead no Supabase
 */
export async function saveFunnelLead(data: Omit<FunnelLead, 'id' | 'created_at' | 'updated_at'>) {
  try {
    const { data: lead, error } = await supabase
      .from('funnel_leads')
      .insert([data])
      .select()
      .single();

    if (error) {
      console.error('Erro ao salvar lead:', error);
      return { success: false, error: error.message };
    }

    return { success: true, data: lead };
  } catch (error) {
    console.error('Erro ao salvar lead:', error);
    return { success: false, error: 'Erro ao salvar dados' };
  }
}

/**
 * Atualiza os dados de um lead existente
 */
export async function updateFunnelLead(id: string, data: Partial<FunnelLead>) {
  try {
    const { data: lead, error } = await supabase
      .from('funnel_leads')
      .update(data)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Erro ao atualizar lead:', error);
      return { success: false, error: error.message };
    }

    return { success: true, data: lead };
  } catch (error) {
    console.error('Erro ao atualizar lead:', error);
    return { success: false, error: 'Erro ao atualizar dados' };
  }
}

/**
 * Busca um lead pelo email
 */
export async function getFunnelLeadByEmail(email: string) {
  try {
    const { data: lead, error } = await supabase
      .from('funnel_leads')
      .select('*')
      .eq('email', email)
      .order('created_at', { ascending: false })
      .limit(1)
      .single();

    if (error && error.code !== 'PGRST116') { // PGRST116 = not found
      console.error('Erro ao buscar lead:', error);
      return { success: false, error: error.message };
    }

    return { success: true, data: lead };
  } catch (error) {
    console.error('Erro ao buscar lead:', error);
    return { success: false, error: 'Erro ao buscar dados' };
  }
}
