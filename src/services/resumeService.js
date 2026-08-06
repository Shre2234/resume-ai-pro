import { supabase } from "../lib/supabaseClient";

export async function uploadResume(file, userId) {
  const fileName = `${userId}-${Date.now()}-${file.name}`;

  const { data: storageData, error: storageError } =
    await supabase.storage
      .from("resumes")
      .upload(fileName, file);

  if (storageError) {
    return { error: storageError };
  }

  const { data, error } = await supabase
    .from("resumes")
    .insert({
      user_id: userId,
      file_name: file.name,
      file_url: storageData.path,
    });

  return { data, error };
}