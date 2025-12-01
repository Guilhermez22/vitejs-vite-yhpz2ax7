import React from 'react';
import { Form, Input, Row, Col, Select, message } from "antd";

const { Option } = Select;

function EnderecoForm({ form }) { 

  async function buscarCep(e) {
    const cep = e.target.value.replace(/\D/g, '').trim();

    if (cep.length !== 8) {
      return; 
    }

    try {
      const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
      const data = await response.json();

      if (!data.erro) {
        // Atualiza os campos de endereço com os dados retornados
        form.setFieldsValue({
          endereco: {
            logradouro: data.logradouro,
            bairro: data.bairro,
            cidade: data.localidade,
            uf: data.uf,
            cep: cep, // mantém o CEP preenchido
          },
        });
      } else {
        message.error("CEP não encontrado.");
        form.setFieldsValue({
          endereco: {
            logradouro: undefined,
            bairro: undefined,
            cidade: undefined,
            uf: undefined,
          },
        });
      }
    } catch (error) {
      console.error("Erro ao buscar CEP:", error);
      message.error("Erro na comunicação com o serviço de CEP.");
    }
  }

  return (
    <>
      <Form.Item
        label="CEP"
        name={["endereco", "cep"]}
        rules={[{ required: true, message: "Informe o CEP!" }]}
      >
        <Input 
          placeholder="00000-000" 
          maxLength={9} 
          onBlur={buscarCep} 
        />
      </Form.Item>

      <Form.Item
        label="Logradouro"
        name={["endereco", "logradouro"]}
        rules={[{ required: true, message: "Informe o logradouro!" }]}
      >
        <Input placeholder="Rua / Avenida" />
      </Form.Item>

      <Form.Item
        label="Bairro"
        name={["endereco", "bairro"]}
        rules={[{ required: true, message: "Informe o bairro!" }]}
      >
        <Input placeholder="Bairro" />
      </Form.Item>

      <Row gutter={8}>
        <Col span={12}>
          <Form.Item
            label="Cidade"
            name={["endereco", "cidade"]}
            rules={[{ required: true, message: "Informe a cidade!" }]}
          >
            <Input placeholder="Cidade" />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label="UF"
            name={["endereco", "uf"]}
            rules={[{ required: true, message: "Informe a UF!" }]}
          >
            <Input placeholder="UF" maxLength={2} />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label="Região"
            name={["endereco", "regiao"]}
            rules={[{ required: true, message: "Selecione a região!" }]}
          >
            <Select placeholder="Selecione">
              <Option value="Norte">Norte</Option>
              <Option value="Nordeste">Nordeste</Option>
              <Option value="Centro-Oeste">Centro-Oeste</Option>
              <Option value="Sudeste">Sudeste</Option>
              <Option value="Sul">Sul</Option>
            </Select>
          </Form.Item>
        </Col>
      </Row>
    </>
  );
}

export default EnderecoForm;
