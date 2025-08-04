import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';

// MCP 서버 인스턴스 생성
const server = new McpServer({
  name: 'calc-mcp-server',
  version: '1.0.0',
});

const numberSchema = z.object({
  a: z.number().describe('첫 번째 숫자'),
  b: z.number().describe('두 번째 숫자'),
});

type NumberInput = z.infer<typeof numberSchema>;

// 덧셈 도구 등록
server.registerTool(
    'add',
    {
        title: '덧셈',
        description: '두 숫자를 더합니다.',
        inputSchema: {
            a: z.number().describe('첫 번째 숫자'),
            b: z.number().describe('두 번째 숫자'),
        },
    },
    async ({ a, b }) => {
        const result = a + b;
        return {
            content: [{ type: 'text', text: `${a} + ${b} = ${result}` }],
        };
    }
);

// 뺄셈 도구 등록
server.registerTool(
    'sub',
    {
        title: '뺄셈',
        description: '두 숫자를 뺍니다.',
        inputSchema: {
            a: z.number().describe('첫 번째 숫자'),
            b: z.number().describe('두 번째 숫자'),
        },
    },
    async ({ a, b }) => {
        const result = a - b;
        return {
            content: [{ type: 'text', text: `${a} - ${b} = ${result}` }],
        };
    }
);

// 곱셈 도구 등록
server.registerTool(
    'multi',
    {
        title: '곱셈',
        description: '두 숫자를 곱합니다.',
        inputSchema: {
            a: z.number().describe('첫 번째 숫자'),
            b: z.number().describe('두 번째 숫자'),
        },
    },
    async ({ a, b }) => {
        const result = a * b;
        return {
            content: [{ type: 'text', text: `${a} * ${b} = ${result}` }],
        };
    }
);

// 나눗셈 도구 등록
server.registerTool(
    'div',
    {
        title: '나눗셈',
        description: '두 숫자를 나눕니다.',
        inputSchema: {
            a: z.number().describe('첫 번째 숫자'),
            b: z.number().describe('두 번째 숫자'),
        },
    },
    async ({ a, b }) => {
        if (b === 0) {
            return {
                content: [{ type: 'text', text: '0으로 나눌 수 없습니다.' }],
                isError: true,
            };
        }
        const result = a / b;
        return {
            content: [{ type: 'text', text: `${a} / ${b} = ${result}` }],
        };
    }
);

// stdio를 사용하여 서버 연결 및 실행
async function main() {
  try {
    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.error('계산기 MCP 서버가 stdio에서 실행 중입니다.');
  } catch (error) {
    console.error('서버 시작 중 오류 발생:', error);
    process.exit(1);
  }
}

main();
