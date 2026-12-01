/**
 * ace 编辑器的模块路径登记 + 补全器。
 *
 * 第二次审查 M11（review-2026-12-01-b）的取舍说明：
 *  - 曾尝试把 `ace-builds` 外置（ES 2367→507KB），但 ace 只有 UMD 入口、无 ESM 导出，
 *    dev 模式下消费者会报 "does not provide an export named 'default'"；
 *  - 也试过把 `?url` 资源改为落盘（assetsInlineLimit=0），但 **Vite 库模式强制内联资源**，
 *    该配置无效。
 *  两条路都需要宿主配合（提供全局 ace / 托管资源），故本轮**保留内联**，把体积代价记入文档。
 *
 * 保留本处的「有 ace 才配置」守卫：UMD 全局加载时 ace 可能不存在，原实现会在模块求值时
 * 抛 `Cannot read properties of undefined (reading 'config')`，连 MtPreview 运行页都加载不了。
 */
import ace from 'ace-builds';

import themeMonokaiUrl from 'ace-builds/src-noconflict/theme-monokai?url';
import workerBaseUrl from 'ace-builds/src-noconflict/worker-base?url';
import modeJsonUrl from 'ace-builds/src-noconflict/mode-json?url';
import workerJsonUrl from 'ace-builds/src-noconflict/worker-json?url';
import snippetsJsonUrl from 'ace-builds/src-noconflict/snippets/json?url';
import modeJavascriptUrl from 'ace-builds/src-noconflict/mode-javascript?url';
import workerJavascriptUrl from 'ace-builds/src-noconflict/worker-javascript?url';
import snippetsJavascriptUrl from 'ace-builds/src-noconflict/snippets/javascript?url';
import 'ace-builds/src-noconflict/ext-language_tools';

if (ace && typeof (ace as any).config?.setModuleUrl === 'function') {
  ace.config.setModuleUrl('ace/theme/monokai', themeMonokaiUrl);

  ace.config.setModuleUrl('ace/mode/base', workerBaseUrl);

  ace.config.setModuleUrl('ace/mode/json', modeJsonUrl);
  ace.config.setModuleUrl('ace/mode/json_worker', workerJsonUrl);
  ace.config.setModuleUrl('ace/snippets/json', snippetsJsonUrl);

  ace.config.setModuleUrl('ace/mode/javascript', modeJavascriptUrl);
  ace.config.setModuleUrl('ace/mode/javascript_worker', workerJavascriptUrl);
  ace.config.setModuleUrl('ace/snippets/javascript', snippetsJavascriptUrl);

  // ace.require('ace/ext/language_tools');
  const langTools = (ace as any).require?.('ace/ext/language_tools');
  langTools?.addCompleter({
    getCompletions: function (
      _editor: any,
      _session: any,
      _pos: any,
      prefix: string | any[],
      callback: (
        arg0: null,
        arg1: {
          name: string; //显示的名称
          value: string; //插入的值，
          score: number; //分数
          meta: string; //描述
        }[]
      ) => void
    ) {
      if (prefix.length === 0) {
        callback(null, []);
        return;
      }
      callback(null, [
        {
          name: '$mtEventCallBack',
          value: '$mtEventCallBack(type,$item_info.id)',
          score: 1000,
          meta: '执行订阅回调函数'
        },
        {
          name: '$mtElMessage',
          value: '$mtElMessage.success("成功")',
          score: 1000,
          meta: '消息提示'
        },
        {
          name: '$mtElMessageBox',
          value: `$mtElMessageBox.alert('This is a message', 'Title', {
            confirmButtonText: 'OK',
            callback: (action) => {
              console.log(action)
            },
          })`,
          score: 1000,
          meta: '消息弹出框'
        },
        {
          name: '$item_info',
          value: '$item_info',
          score: 1000,
          meta: '回调函数中获取当前触发事件图形的信息'
        }
      ]);
    }
  });
} else {
  console.warn('[hmi-core] ace 不可用（UMD 未提供全局 ace？）：代码编辑器将不可编辑，其余功能不受影响');
}
