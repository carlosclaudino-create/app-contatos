// App.js atualizado
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Button, FlatList, StyleSheet, Text, View } from 'react-native';
import { supabase } from './supabase';

export default function App() {
    const [loading, setLoading] = useState(false);
    const [contatos, setContatos] = useState([]); // Novo estado para guardar os contatos do banco

    // Função para buscar os contatos direto do Supabase
    const carregarContatosDoBanco = async () => {
        try {
            const { data, error } = await supabase
                .from('contatos')
                .select('*'); // Seleciona todas as colunas

            if (error) throw error;
            setContatos(data); // Salva no estado para renderizar na tela
        } catch (error) {
            console.error('Erro ao buscar dados:', error.message);
        }
    };

    // Carrega os dados assim que o app abre
    useEffect(() => {
        carregarContatosDoBanco();
    }, []);

    const puxarESalvarContatos = async () => {
        setLoading(true);
        try {
            const resposta = await fetch('https://jsonplaceholder.typicode.com/users');
            const usuarios = await resposta.json();

            const contatosFormatados = usuarios.map((usuario) => ({
                nome: usuario.name,
                email: usuario.email,
                telefone: usuario.phone,
            }));

            const { error } = await supabase
                .from('contatos')
                .insert(contatosFormatados);

            if (error) throw error;

            Alert.alert('Sucesso!', 'Contatos salvos no Supabase.');

            // Atualiza a lista na tela logo após salvar
            carregarContatosDoBanco();

        } catch (error) {
            Alert.alert('Erro', error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>Sincronizador de Contatos</Text>

            {loading ? (
                <ActivityIndicator size="large" color="#0000ff" />
            ) : (
                <Button title="Puxar Contatos e Salvar" onPress={puxarESalvarContatos} />
            )}

            {/* Lista para exibir o que está no banco */}
            <FlatList
                data={contatos}
                keyExtractor={(item) => item.id}
                style={styles.lista}
                renderItem={({ item }) => (
                    <View style={styles.itemContato}>
                        <Text style={styles.nomeContato}>{item.nome}</Text>
                        <Text>{item.email} | {item.telefone}</Text>
                    </View>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        paddingTop: 60,
        paddingHorizontal: 20,
    },
    titulo: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center',
    },
    lista: {
        marginTop: 20,
    },
    itemContato: {
        padding: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    nomeContato: {
        fontWeight: 'bold',
        fontSize: 16,
    },
});