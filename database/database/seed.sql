USE maos_solidarias;

INSERT INTO usuarios (nome, email, senha_hash) VALUES
('Voluntario Demo', 'voluntario@maossolidarias.org.br', 'demo123');

INSERT INTO doadores (nome, telefone, email) VALUES
('Ana Paula Costa', '(18) 99999-1111', 'ana.costa@email.com'),
('Carlos Eduardo Rocha', '(18) 99999-2222', 'carlos.rocha@email.com');

INSERT INTO doacoes (doador_id, descricao, quantidade, data_doacao) VALUES
(1, 'Cestas basicas', 5, '2026-11-20'),
(2, 'Cobertores', 10, '2026-11-25');
