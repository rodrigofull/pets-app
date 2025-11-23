import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import { supabase } from '../lib/supabase';

export async function createPet({ type, status, description }) {
  // Foto
  const photo = await ImagePicker.launchImageLibraryAsync({
    allowsEditing: true,
    base64: false,
  });

  if (photo.canceled) return;

  const file = photo.assets[0];

  // Localização
  let { status: locStatus } = await Location.requestForegroundPermissionsAsync();
  if (locStatus !== 'granted') {
    alert("Permissão de localização necessária");
    return;
  }

  const location = await Location.getCurrentPositionAsync({});

  // Upload da foto no Supabase
  const fileName = `pets/${Date.now()}.jpg`;

  const { data: uploadData } = await supabase.storage
    .from("pets")
    .upload(fileName, {
      uri: file.uri,
      type: "image/jpeg",
      name: fileName,
    });

  const publicUrl = supabase.storage
    .from("pets")
    .getPublicUrl(fileName).data.publicUrl;

  // Inserir no banco
  const { data, error } = await supabase
    .from("pets")
    .insert({
      type,
      status,
      description,
      photo_url: publicUrl,
      latitude: location.coords.latitude,
      longitude: location.coords.longitude,
    });

  return { data, error };
}